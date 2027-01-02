
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./jobsidebar.css";
import { useSelector, useDispatch } from "react-redux";
import { setSavedJobs } from "../../assets/store/savedjobs";
import { setViewedJobs } from "../../assets/store/viewedjobs";

function SeekerSidebar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentUser = localStorage.getItem("currentUser");

  const jobs = useSelector((state) => state.job.jobs);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      alert("You are yet to login");
      navigate("/register/login");
    }
  }, [currentUser, navigate]);

  const closeMenu = () => setOpen(false);

  const logOut = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to log-out?"
    );

    if (confirmLogout) {
      // Clear the active login identity
      localStorage.removeItem("currentUser");

      // Clear personal Redux data from the current session
      dispatch(setSavedJobs([]));
      dispatch(setViewedJobs([]));

      navigate("/register/login");
    }
  };

  return (
    <>
      {/* Hamburger Button */}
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
        className={`pt-3 job-sidebar ${open ? "sidebar-open" : ""}`}
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(17, 97, 218, 0.62), rgba(17, 133, 235, 0.46)),
            url('/seeker/side-image.png')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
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
          <Link onClick={closeMenu} to="/seeker/dashboard/dashboard" className="link">
            <i className="bi bi-house-door-fill"></i>
            <span>Dashboard</span>
          </Link>

          <Link onClick={closeMenu} to="/seeker/dashboard/jobs" className="link">
            <i className="bi bi-search"></i>
            <span>Browse Jobs</span>
          </Link>

          <Link onClick={closeMenu} to="/seeker/dashboard/applications" className="link">
            <i className="bi bi-send-fill"></i>
            <span>My Applications</span>
          </Link>

          <Link onClick={closeMenu} to="/seeker/dashboard/profile" className="link">
            <i className="bi bi-person-fill"></i>
            <span>My Profile</span>
          </Link>

          <Link onClick={closeMenu} to="/seeker/dashboard/savedjobs" className="link">
            <i className="bi bi-bookmark"></i>
            <span>Saved Jobs</span>
          </Link>

          <Link onClick={closeMenu} to="/seeker/dashboard/dashboard" className="link">
            <i className="bi bi-bell-fill"></i>
            <span>Notifications</span>
            <span className="notification-count">{jobs.length}</span>
          </Link>

          <Link onClick={logOut} className="link logout-link">
            <i className="bi bi-box-arrow-right"></i>
            <span>Logout</span>
          </Link>
        </nav>

        {/* Bottom Card */}
        <div className="promo">
          <i className="bi bi-rocket-takeoff-fill"></i>
          <h5>Your Dream Job</h5>
          <p>is Closer Than You Think!</p>

          <button>
            Keep Going <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </section>
    </>
  );
}

export default SeekerSidebar;
