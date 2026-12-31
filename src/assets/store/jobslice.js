import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
    name: "jobslice",
    initialState: {
        jobs: []
    },
    reducers: {
        addJob: (state, action)=>{
            state.jobs.push(action.payload)
        },
        deleteJob: (state, action)=>{
            state.jobs= state.jobs.filter(job=>job.id!==action.payload)
        }
    }
})
export const {addJob,deleteJob} = jobSlice.actions
export default jobSlice.reducer