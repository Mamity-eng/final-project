import { useNavigate } from "react-router-dom";
import "./employerjobcard.css";

function EmployerJobCard({
    jobId,
    jobTitle,
    companyName,
    companyLogo,
    location,
    jobType,
    salary,
    postedDate,
    applicationCount,
    onDelete,
    onEdit,
    onView
}) {
    const navigate = useNavigate()
    return (
        <div className="employer-job-card">

            <div className="d-flex justify-content-between align-items-start">

                <div>
                    <h5 className="job-heading">{jobTitle}</h5>
                    <p className="company-name">{companyName}</p>
                </div>

                <span className="job-status">Active</span>

            </div>

            {companyLogo && (
                <img
                    src={companyLogo}
                    alt="Company logo"
                    className="company-logo"
                />
            )}

            <div className="job-details">

                <p><i className="bi bi-geo-alt"></i>{location}</p>

                <p><i className="bi bi-briefcase"></i>{jobType}</p>

                <p><i className="bi bi-wallet2"></i>{salary}</p>

            </div>

            <div className="application-info">

                <span>
                    <i className="bi bi-people me-2"></i>
                    Applications received
                </span>

                <strong>{applicationCount}</strong>

            </div>

            <p className="posted-date">
                <i className="bi bi-calendar3 me-2"></i>
                Posted: {postedDate}
            </p>

            <div className="card-actions">

                <button
                    className="btn btn-primary"
                    onClick={() => navigate(`/employer/dashboard/applications/${jobId}`)}
                >
                    View Applicants
                </button>

                

                <button
                    className="btn btn-outline-danger"
                    onClick={() => onDelete(jobId)}
                >
                    <i className="bi bi-trash"></i>
                </button>

            </div>

        </div>
    );
}

export default EmployerJobCard;
