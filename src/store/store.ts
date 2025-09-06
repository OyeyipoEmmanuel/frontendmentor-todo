import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./storeUserDetails";

export const store = configureStore({
    reducer:{
        userDetails: userSlice
    }
})