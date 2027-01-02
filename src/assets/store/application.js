
import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
  name: "applications",

  initialState: {
    applications: [],
  },

  reducers: {
    addApplication: (state, action) => {
      const alreadyApplied = state.applications.some(
        (app) =>
          app.jobId === action.payload.jobId &&
          app.applicantId === action.payload.applicantId
      );

      if (!alreadyApplied) {
        state.applications.push(action.payload);
      }
    },

    updateApplicationStatus: (state, action) => {
      const { id, status } = action.payload;

      const application = state.applications.find(
        (app) => app.id === id
      );

      if (application) {
        application.status = status;
      }
    },

    removeApplication: (state, action) => {
      state.applications = state.applications.filter(
        (app) => app.id !== action.payload
      );
    },

    setApplications: (state, action) => {
      state.applications = action.payload;
    },
  },
});

export const {
  addApplication,
  updateApplicationStatus,
  removeApplication,
  setApplications,
} = applicationSlice.actions;

export default applicationSlice.reducer;
