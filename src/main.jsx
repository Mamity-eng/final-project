
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import searchReducer from "./assets/store/search"
import jobsliceReducer from "./assets/store/jobslice"
import { Provider } from 'react-redux';
import applicationReducer from "./assets/store/application";
import viewedJobsReducer from "./assets/store/viewedjobs.js";
import savedJobsReducer from './assets/store/savedjobs.js';

const initialJobs = JSON.parse(localStorage.getItem("jobs")) || [];
const initialApplications = JSON.parse(localStorage.getItem("applications")) || [];
const initialViewedJobs = JSON.parse(localStorage.getItem("viewedJobs")) || [];
const initialSavedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

export const store = configureStore({
  reducer: {
    search: searchReducer,
    job: jobsliceReducer,
    applications: applicationReducer,
    viewedJobs: viewedJobsReducer,
   savejobs: savedJobsReducer
  },

  preloadedState: {
    job: {
      jobs: initialJobs
    },
    applications: {
      applications: initialApplications
    },
    viewedJobs: {
      viewedJobs: initialViewedJobs
    },
    savejobs: {
      savejobs: initialSavedJobs
    }
  }
});
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem("jobs", JSON.stringify(state.job.jobs));

  localStorage.setItem(
    "applications",
    JSON.stringify(state.applications.applications)
  );

  localStorage.setItem(
    "viewedJobs",
    JSON.stringify(state.viewedJobs.viewedJobs)
  );

  localStorage.setItem(
    "savedJobs",
    JSON.stringify(state.savejobs.savejobs)
  );
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
