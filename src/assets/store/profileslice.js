import { createSlice } from "@reduxjs/toolkit";
const seekerProfileSlice = createSlice({
    name: "seekerProfile",
    initialState: {
        profile: {}
    },
    reducers: {
        addProfile: (state, action)=>{
            state.profile += action.payload
        }
    }
})
export const {addProfile} = seekerProfileSlice.actions
export default seekerProfileSlice.reducer