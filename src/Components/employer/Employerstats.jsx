
import { useSelector } from "react-redux";
import "./employerstats.css";

function EmployerStats() {
    const jobs = useSelector((state) => state.job.jobs);

    const applications = useSelector(
        (state) => state.applications.applications
    );

    const totalJobs = jobs.length;

    const activeJobs = jobs.filter(
        (job) => job.status !== "closed"
    ).length;

    const totalApplications = applications.length;

    const pendingApplications = applications.filter(
        (app) => app.status === "pending"
    ).length;

    const shortlistedApplications = applications.filter(
        (app) => app.status === "shortlisted"
    ).length;

    const rejectedApplications = applications.filter(
        (app) => app.status === "rejected"
    ).length;

    return (
        <section className="employer-stats">

            <div className="stat-card">
                <div className="stat-icon blue">
                    <i className="bi bi-briefcase-fill"></i>
                </div>
                <div>
                    <p>Total Jobs</p>
                    <h3>{totalJobs}</h3>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon green">
                    <i className="bi bi-check-circle-fill"></i>
                </div>
                <div>
                    <p>Active Jobs</p>
                    <h3>{activeJobs}</h3>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon orange">
                    <i className="bi bi-people-fill"></i>
                </div>
                <div>
                    <p>Total Applicants</p>
                    <h3>{totalApplications}</h3>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon purple">
                    <i className="bi bi-clock-history"></i>
                </div>
                <div>
                    <p>Pending Applications</p>
                    <h3>{pendingApplications}</h3>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon green">
                    <i className="bi bi-person-check-fill"></i>
                </div>
                <div>
                    <p>Shortlisted Applicants</p>
                    <h3>{shortlistedApplications}</h3>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon blue">
                    <i className="bi bi-x-circle-fill"></i>
                </div>
                <div>
                    <p>Rejected Applications</p>
                    <h3>{rejectedApplications}</h3>
                </div>
            </div>

        </section>
    );
}

export default EmployerStats;
