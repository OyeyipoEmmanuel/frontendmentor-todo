import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        useremail: '',
        userId: ''
    },
    reducers: {
        setUser(state, action){
            state.useremail = action.payload.email;
            state.userId = action.payload.id
        }
    }
})

export const {setUser} = userSlice.actions
export default userSlice.reducer