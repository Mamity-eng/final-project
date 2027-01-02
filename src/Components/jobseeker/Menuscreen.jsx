
import { Link } from "react-router-dom";
import "./menu.css";
import { useSelector } from "react-redux";


function Menuscreen() {
    const currentUser = localStorage.getItem("currentUser");

    const profileDetails = currentUser
        ? localStorage.getItem(`Details_${currentUser}`)
        : null;

    const user = JSON.parse(profileDetails || "null");

    const applications = useSelector((state) =>
        state.applications.applications
    );

    const viewedJobs = useSelector((state) =>
        state.viewedJobs.viewedJobs
    );

    const savedJobs = useSelector((state) =>
        state.savejobs.savejobs
    );

    // Only count this jobseeker's applications
    const userApplications = applications.filter(
        (app) => app.applicantId === currentUser
    );

    const totalApplications = userApplications.length;

    const pendingApplications = userApplications.filter(
        (app) => app.status === "pending"
    ).length;

    const shortlistedApplications = userApplications.filter(
        (app) => app.status === "shortlisted"
    ).length;

    const rejectedApplications = userApplications.filter(
        (app) => app.status === "rejected"
    ).length;


    return (
        <>
            <section
                className="screen"
                style={{
                    backgroundImage: `
                    linear-gradient(135deg, rgba(4, 38, 88, 0.75), rgba(0, 136, 255, 0.13)),
                    url('/seeker/jobseeker-back.png')
                    `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    minHeight: "30vh",
                    width: "96%",
                    margin: "20px 0px 0px 20px",
                    borderRadius: "20px",
                    padding: "30px",
                }}
            >
                <div>
                    <h2 className="welcome-text">
                        Welcome Back, <span>{user?.values?.lastname || "User"}!</span> 👏
                    </h2>

                    <p className="text-white">
                        Your next Opportunity is just a click away.
                    </p>

                    <Link to="/seeker/dashboard/jobs">
                        <button className="btn btn-primary btn-lg rounded-3 shadow-sm fw-semibold mt-3">
                            Browse Jobs <i className="bi bi-arrow-right ms-2"></i>
                        </button>
                    </Link>
                </div>
            </section>

            {/* STATISTICS CARDS */}
            <section className="menu-stats">
                <div className="row g-4">

                    <div className="col-md-6 col-xl-4">
                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <i className="bi bi-send"></i>
                            </div>
                            <p className="stat-title">Total Applications</p>
                            <h3 className="stat-value">{totalApplications}</h3>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-4">
                        <div className="stat-card">
                            <div className="stat-icon orange">
                                <i className="bi bi-clock-history"></i>
                            </div>
                            <p className="stat-title">Pending Applications</p>
                            <h3 className="stat-value">{pendingApplications}</h3>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-4">
                        <div className="stat-card">
                            <div className="stat-icon green">
                                <i className="bi bi-check-circle"></i>
                            </div>
                            <p className="stat-title">Shortlisted Applications</p>
                            <h3 className="stat-value">{shortlistedApplications}</h3>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-4">
                        <div className="stat-card">
                            <div className="stat-icon purple">
                                <i className="bi bi-x-circle"></i>
                            </div>
                            <p className="stat-title">Rejected Applications</p>
                            <h3 className="stat-value">{rejectedApplications}</h3>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-4">
                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <i className="bi bi-eye"></i>
                            </div>
                            <p className="stat-title">Jobs Viewed</p>
                            <h3 className="stat-value">{viewedJobs.length}</h3>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-4">
                        <div className="stat-card">
                            <div className="stat-icon green">
                                <i className="bi bi-bookmark"></i>
                            </div>
                            <p className="stat-title">Saved Jobs</p>
                            <h3 className="stat-value">{savedJobs.length}</h3>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}

export default Menuscreen;
