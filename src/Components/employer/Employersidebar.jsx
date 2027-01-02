
import { Link, useNavigate } from "react-router-dom";
import "./employersidebar.css";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

function EmployerSidebar() {
  const navigate = useNavigate();

  const currentEmployer = localStorage.getItem("currentEmployer");

  const [open, setOpen] = useState(false);

  const jobs = useSelector((state) => state.job.jobs);

  // Only count jobs posted by this employer
  const employerJobs = jobs.filter(
    (job) => job.employerId === currentEmployer
  );

  const totalJobs = employerJobs.length;

  useEffect(() => {
    if (!currentEmployer) {
      alert("You are yet to login");
      navigate("/register/employer/login");
    }
  }, [currentEmployer, navigate]);

  const closeMenu = () => setOpen(false);

  const logOut = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to log-out?"
    );

    if (confirmLogout) {
      // Remove only the active employer identity
      localStorage.removeItem("currentEmployer");

      navigate("/register/employer/login");
    }
  };

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setOpen(!open)}
      >
        <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`}></i>
      </button>

      {/* Mobile Background Overlay */}
      {open && (
        <div className="sidebar-overlay" onClick={closeMenu}></div>
      )}

      <section
        className={`pt-3 emp-sidebar ${open ? "sidebar-open" : ""}`}
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(17, 97, 218, 0.62), rgba(17, 133, 235, 0.46)),
            url('/seeker/side-image.png')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        {/* Logo */}
        <div className="logo">
          <i className="bi bi-briefcase-fill"></i>

          <div>
            <h3>
              Job<span>Connect</span>
            </h3>
            <p>Find · Apply · Grow</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar">
          <Link
            onClick={closeMenu}
            to="/employer/dashboard/"
            className="link"
          >
            <i className="bi bi-house-door-fill"></i>
            <span>Dashboard</span>
          </Link>

          <Link
            onClick={closeMenu}
            to="/employer/dashboard/postjob"
            className="link"
          >
            <i className="bi bi-briefcase-fill"></i>
            <span>Post a job</span>
          </Link>

          <Link
            onClick={closeMenu}
            to="/employer/dashboard/postedjobs"
            className="link"
          >
            <i className="bi bi-send-fill"></i>
            <span>My Jobs</span>
          </Link>

          <Link
            onClick={closeMenu}
            to="/employer/dashboard/applications"
            className="link"
          >
            <i className="bi bi-people-fill"></i>
            <span>Manage Applications</span>
          </Link>

          <Link
            onClick={closeMenu}
            to="/employer/dashboard/company-profile"
            className="link"
          >
            <i className="bi bi-houses-fill"></i>
            <span>Company Profile</span>
          </Link>

          <Link
            onClick={closeMenu}
            to="/employer/dashboard/postedjobs"
            className="emp-nav-link link"
          >
            <i className="bi bi-bell-fill"></i>
            <span>Notifications</span>

            <span className="notification-count">
              {totalJobs}
            </span>
          </Link>

          <Link
            onClick={logOut}
            className="link logout-link"
          >
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </Link>
        </nav>

        {/* Sidebar Bottom Card */}
        <div className="promo">
          <i className="bi bi-rocket-takeoff-fill"></i>

          <h5>Find Talents</h5>
          <p>Finding your talents is closer than you think!</p>

          <button>
            Keep Going <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </section>
    </>
  );
}

export default EmployerSidebar;
