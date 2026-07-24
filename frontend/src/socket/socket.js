let socket = null;
let messageHandler = null;

export const connectSocket = (userId) => {
    const apiVal = import.meta.env.VITE_API_URL || "http://localhost:8002/api/v1";
    let wsUrl = "ws://localhost:8002/ws";
    try {
        const url = new URL(apiVal);
        const wsScheme = url.protocol === "https:" ? "wss:" : "ws:";
        wsUrl = `${wsScheme}//${url.host}/ws`;
    } catch (e) {
        console.error("Failed to parse VITE_API_URL for WebSocket:", e);
    }
    socket = new WebSocket(wsUrl);

    socket.onopen = () => {
        console.log("✅ WebSocket Connected");

        socket.send(
            JSON.stringify({
                type: "join",
                user_id: userId,
            })
        );
    };

    socket.onmessage = (event) => {
        console.log("📩 Message:", event.data);

        if (messageHandler) {
            messageHandler(JSON.parse(event.data));
        }
    };

    socket.onclose = (event) => {
        console.log("❌ WebSocket Closed");
        console.log("Code:", event.code);
        console.log("Reason:", event.reason);
        console.log("Was Clean:", event.wasClean);
    };

    socket.onerror = (error) => {
        console.error("WebSocket Error:", error);
    };
};

export const setMessageHandler = (handler) => {
    messageHandler = handler;
};

export const getSocket = () => socket;