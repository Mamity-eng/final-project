
import { useState } from "react";
import { useSelector } from "react-redux";
import "./application.css";

function MyApplications() {
  const applications = useSelector(
    (state) => state.applications.applications
  );


  const myApplications = applications.filter(
    (app) => app.applicantId
  );

  const [filter, setFilter] = useState("All");
  const [selectedApp, setSelectedApp] = useState(null);

  const filteredApplications =
    filter === "All"
      ? myApplications
      : myApplications.filter(
          (app) => app.status?.toLowerCase() === filter.toLowerCase()
        );

  return (
    <div className="my-applications-page">

      <div className="applications-heading">
        <div>
          <h2>My Applications</h2>
          <p>Track the progress of your job applications.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">

        <div className="col-6 col-lg-3">
          <div className="application-stat">
            <i className="bi bi-send text-primary"></i>
            <h3>{myApplications.length}</h3>
            <p>Total Applications</p>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="application-stat">
            <i className="bi bi-clock text-warning"></i>
            <h3>{myApplications.filter(app => app.status === "pending").length}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="application-stat">
            <i className="bi bi-check-circle text-success"></i>
            <h3>{myApplications.filter(app => app.status === "shortlisted").length}</h3>
            <p>Shortlisted</p>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="application-stat">
            <i className="bi bi-x-circle text-danger"></i>
            <h3>{myApplications.filter(app => app.status === "rejected").length}</h3>
            <p>Rejected</p>
          </div>
        </div>

      </div>

      {/* Application Cards */}
<div className="applications-list">
  {filteredApplications.length > 0 ? (
    filteredApplications.map((app) => (
      <div className="application-card" key={app.id}>
        <div className="application-card-top">
          <div>
            <h5>{app.jobTitle}</h5>
            <p>{app.companyName}</p>
          </div>

          <span className={`application-status ${app.status}`}>
            {app.status}
          </span>
        </div>

        <div className="application-card-bottom">
          <p>
            <i className="bi bi-calendar3 me-3"></i> 
            Applied: {app.appliedDate}
          </p>

          <button
            className="view-application-btn"
            onClick={() => setSelectedApp(app)}
          >
            View Details <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    ))
  ) : (
    <p className="text-center py-5">No applications found.</p>
  )}
</div>

      {/* Application Details Modal */}
      {selectedApp && (
        <div className="application-modal-overlay">
          <div className="application-details-modal">

            <div className="d-flex justify-content-between mb-3">
              <h4>Application Details</h4>
              <button
                className="btn-close"
                onClick={() => setSelectedApp(null)}
              ></button>
            </div>

            <p><strong>Job Title:</strong> {selectedApp.jobTitle}</p>
            <p><strong>Company:</strong> {selectedApp.companyName}</p>
            <p><strong>Name:</strong> {selectedApp.fullname}</p>
            <p><strong>Email:</strong> {selectedApp.email}</p>
            <p><strong>Phone:</strong> {selectedApp.phone}</p>
            <p><strong>Experience:</strong> {selectedApp.experiencelevel}</p>
            <p><strong>Applied Date:</strong> {selectedApp.appliedDate}</p>
            <p><strong>Status:</strong> {selectedApp.status}</p>

            <div>
              <strong>Cover Letter</strong>
              <p>{selectedApp.coverletter}</p>
            </div>

            <button
              className="btn btn-primary w-100 mt-3"
              onClick={() => setSelectedApp(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default MyApplications;
