
import { useSelector, useDispatch } from "react-redux";
import { updateApplicationStatus } from "../../assets/store/application";
import { useParams } from "react-router-dom";
import "./viewapplicants.css";

function ViewApplicants({ jobId: propJobId }) {
  const dispatch = useDispatch();
  const { jobId: routeJobId } = useParams();

  const jobId = propJobId ?? routeJobId;

  const currentEmployer = localStorage.getItem("currentEmployer");

  const applications = useSelector(
    (state) => state.applications.applications
  );

  const employerApplications = applications.filter(
    (app) => app.employerId === currentEmployer
  );

  const jobApplications = employerApplications.filter(
    (app) => !jobId || String(app.jobId) === String(jobId)
  );

  const handleStatus = (id, status) => {
    dispatch(updateApplicationStatus({ id, status }));
  };

  // Keep the rest of your existing JSX here.

    return (
        <div className="container p-4 applicants-page">

            <div className="applicants-header">
                <div>
                    <h3>Job Applicants</h3>
                    <p>Manage and review applications for your job posting.</p>
                </div>

                <span className="applicant-count">
                    <i className="bi bi-people-fill"></i>
                    {" "}{jobApplications.length} Applicants
                </span>
            </div>

            {jobApplications.length > 0 ? (

                <div className="applicants-list">

                    {jobApplications.map((app) => (

                        <div className="applicant-card" key={app.id}>

                            <div className="applicant-top">

                                <div className="applicant-avatar">
                                    <i className="bi bi-person-fill"></i>
                                </div>

                                <div className="applicant-info">
                                    <h5>{app.fullname}</h5>
                                    <p>{app.email}</p>
                                </div>

                                <span className={`application-status ${app.status}`}>
                                    {app.status}
                                </span>

                            </div>

                            <div className="applicant-details">

                                <div>
                                    <i className="bi bi-telephone"></i>
                                    <span>{app.phone}</span>
                                </div>

                                <div>
                                    <i className="bi bi-briefcase"></i>
                                    <span>{app.experiencelevel}</span>
                                </div>

                            </div>

                            <div className="cover-letter">
                                <h6>Cover Letter</h6>
                                <p>{app.coverletter}</p>
                            </div>

                            <div className="applicant-actions">

                                <button
                                    className="btn btn-success"
                                    onClick={() => handleStatus(app.id, "shortlisted")}
                                    disabled={app.status === "shortlisted"}
                                >
                                    <i className="bi bi-check-circle"></i> Accept
                                </button>

                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleStatus(app.id, "rejected")}
                                    disabled={app.status === "rejected"}
                                >
                                    <i className="bi bi-x-circle"></i> Reject
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="no-applicants">
                    <i className="bi bi-people"></i>
                    <h5>No Applicants Yet</h5>
                    <p>No applicants have applied for this job yet.</p>
                </div>

            )}

        </div>
    );
}

export default ViewApplicants;
