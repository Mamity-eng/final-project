
import { createSlice } from "@reduxjs/toolkit";

const viewedJobsSlice = createSlice({
  name: "viewedJobs",

  initialState: {
    viewedJobs: [],
  },

  reducers: {
    addViewedJob: (state, action) => {
      const alreadyViewed = state.viewedJobs.some(
        (job) => job.id === action.payload.id
      );

      if (!alreadyViewed) {
        state.viewedJobs.push(action.payload);
      }
    },

    setViewedJobs: (state, action) => {
      state.viewedJobs = action.payload;
    },
  },
});

export const { addViewedJob, setViewedJobs } = viewedJobsSlice.actions;

export default viewedJobsSlice.reducer;
