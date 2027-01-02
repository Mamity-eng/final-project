
import { createSlice } from "@reduxjs/toolkit";

const savedjobSlice = createSlice({
  name: "savejob",

  initialState: {
    savejobs: [],
  },

  reducers: {
    saveJob: (state, action) => {
      const alreadySaved = state.savejobs.some(
        (job) => job.id === action.payload.id
      );

      if (!alreadySaved) {
        state.savejobs.push(action.payload);
      }
    },

    removeSavedjob: (state, action) => {
      state.savejobs = state.savejobs.filter(
        (job) => job.id !== action.payload
      );
    },

    setSavedJobs: (state, action) => {
      state.savejobs = action.payload;
    },
  },
});

export const {
  saveJob,
  removeSavedjob,
  setSavedJobs,
} = savedjobSlice.actions;

export default savedjobSlice.reducer;
