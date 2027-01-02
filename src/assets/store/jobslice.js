
import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
  name: "jobslice",

  initialState: {
    jobs: [],
  },

  reducers: {
    addJob: (state, action) => {
      state.jobs.push(action.payload);
    },

    deleteJob: (state, action) => {
      state.jobs = state.jobs.filter(
        (job) => job.id !== action.payload
      );
    },

    setJobs: (state, action) => {
      state.jobs = action.payload;
    },
  },
});

export const { addJob, deleteJob, setJobs } = jobSlice.actions;

export default jobSlice.reducer;
