let socket = null;
let messageHandler = null;

export const connectSocket = (userId) => {
    socket = new WebSocket("ws://localhost:8000/ws");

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