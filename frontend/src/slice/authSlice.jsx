import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";


// Initial state before login

const initialState = {
    user: null,
    auth_user: null,
    accessToken: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    role: null,
    email: null,

};

// sponsor Login API

export const sponsorLogin = createAsyncThunk(
    "auth/login",
    async (loginData, thunkAPI) => {
        try {

            const resData = await api.post("/auth/login", loginData)
            console.log("Login API response in auth slice :", resData.data);

            if (resData.data && resData.data.user) {
                localStorage.setItem("auth_user", JSON.stringify(resData.data.user));
                localStorage.setItem("user", JSON.stringify(resData.data.user));
            }
            if (resData.data && resData.data.token) {
                localStorage.setItem("token", resData.data.token);
            }

            return resData.data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || error.message || "Login Failed"
            );

        }

    }
)


//creating slice for user authentication 

const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {

        logout: (state) => {
            state.user = null;
            state.accessToken = null;
            state.isAuthenticated = false;
            state.auth_user = null


            //when we logout we have to remove the tocken from the localstorage 
            localStorage.removeItem("auth_user");
            localStorage.removeItem("user");
            localStorage.removeItem("token");
        }
    },

    extraReducers: (builder) => {

        //pending state

        builder.addCase(sponsorLogin.pending, (state) => {
            state.loading = true;
            state.error = null;
        })

        //login sucess the rin thi {redux call this automatically when login is succes}

        builder.addCase(sponsorLogin.fulfilled, (state, action) => {

            state.loading = false;
            state.isAuthenticated = true;
            state.user = action.payload.user;
            state.accessToken = action.payload.token;


        })


        //is the login is failed the this reducer will executes 

        builder.addCase(sponsorLogin.rejected, (state, action) => {

            state.loading = false
            state.error = action.payload
        })
    }

})


//reducers
export const { logout } = authSlice.actions
export default authSlice.reducer
