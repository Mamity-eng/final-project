import { Route, Routes } from "react-router-dom";
import "./App.css";
import Register from "./Components/Registration";
import Jobseeker from "./Components/Jobseekerform";
import Employer from "./Components/Employerform";
import SeekerDashboard from "./Components/jobseeker/Dashboard";
import SeekerSidebar from "./Components/jobseeker/Seekersidebar";
import Menuscreen from "./Components/jobseeker/Menuscreen";
import Jobs from "./Components/jobseeker/Jobs";
import Login from "./Components/jobseeker/Login";
import Emplogin from "./Components/employer/Login";
import Employerdashboard from "./Components/employer/Dashboard";
import Jobpostingform from "./Components/employer/Job-posting";
import MyApplications from "./Components/jobseeker/Applicationcard";
import Profile from "./Components/jobseeker/Profile";
import Notfound from "./Components/Notfound";
import Savedjobs from "./Components/jobseeker/Savedjobs";
import Postedjobs from "./Components/employer/Postedjobs";
import ViewApplicants from "./Components/employer/Viewapplicants";
import Employerscreen from "./Components/employer/Menuscreen";
import CompanyProfile from "./Components/employer/CompanyProfile";
import ForgotPassword from "./Components/Forgotpassword";
import Home from "./Components/home/Home";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}>

        </Route>
        <Route path="/register" element={<Register />}>
          <Route path="/register/seeker" element={<Jobseeker />} />
          <Route path="/register/employer" element={<Employer />} />
          <Route path="/register/login" element={<Login />} />
          <Route path="/register/employer/login" element={<Emplogin />} />
          <Route path="/register/forgot-password" element={<ForgotPassword/>} />
          <Route index element={<Jobseeker />} />
        </Route>
        <Route path="/seeker/dashboard" element={<SeekerDashboard />}>
          <Route index element={<Menuscreen />} />
          <Route path="/seeker/dashboard/dashboard" element={<Menuscreen />} />
          <Route path="/seeker/dashboard/jobs" element={<Jobs />} />
          <Route
            path="/seeker/dashboard/applications"
            element={<MyApplications />}
          />
          <Route path="/seeker/dashboard/profile" element={<Profile />} />
          <Route path="/seeker/dashboard/savedjobs" element={<Savedjobs />} />
        </Route>
        <Route path="/employer/dashboard" element={<Employerdashboard />}>
          <Route index element={<Employerscreen />} />
          <Route path="/employer/dashboard/" element={<Employerscreen />} />
          <Route
            path="/employer/dashboard/postjob"
            element={<Jobpostingform />}
          />
          <Route
            path="/employer/dashboard/postedjobs"
            element={<Postedjobs />}
          />
          <Route
            path="/employer/dashboard/applications"
            element={<ViewApplicants />}
          />

          <Route
            path="/employer/dashboard/applications/:jobId"
            element={<ViewApplicants />}
          />
          <Route
    path="/employer/dashboard/company-profile"
    element={<CompanyProfile/>}
/>
        </Route>
        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
}

export default App;
