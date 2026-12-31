import { useState } from "react";
import ApplyModal from "../jobseeker/Applymodal";
import "./jobcard.css";
import { useDispatch, useSelector } from "react-redux";
import { saveJob, removeSavedjob } from "../../assets/store/savedjobs";
const JobCard = ({
  jobId,
  employerId,
  companyLogo,
  companyName,
  jobTitle,
  location,
  jobType,
  salary,
  experience,
  description,
  postedDate,
}) => {
  const [showModal, setShowModal] = useState(false);

  const job = {
    id: jobId,
    employerId: employerId,
    companyLogo,
    jobtitle: jobTitle,
    companyname: companyName,
    joblocation: location,
    employmenttype: jobType,
    salaryrange: salary,
    experiencelevel: experience,
    jobdescription: description,
    posteddate: postedDate,
};
  const dispatch = useDispatch();

const savedJobs = useSelector((state) => state.savejobs.savejobs);

const isSaved = savedJobs.some((item) => item.id === jobId);

const handleSave = () => {
  if (isSaved) {
    const confirmRemove = window.confirm("Do you want to unsave this job?");

    if (confirmRemove) {
      dispatch(removeSavedjob(jobId));
    }
  } else {
    const confirmSave = window.confirm("Do you want to save this job?");

    if (confirmSave) {
      dispatch(saveJob(job));
    }
  }
};
  return (
    <>
      <div className="job-card g-3 m-2">
        <div className="d-flex justify-content-between align-items-start col-12 col-md-12">
          <div className="d-flex align-items-center gap-3">
            <img src={companyLogo} alt={companyName} className="company-logo" />

            <div>
              <h6>{companyName}</h6>
              <small>{postedDate}</small>
            </div>
          </div>

          <button className="save-btn" onClick={handleSave}>
  <i
    className={`bi ${isSaved ? "bi-bookmark-fill" : "bi-bookmark"}`}
  ></i>
</button>
        </div>

        <div className="job-details">
          <h5>{jobTitle}</h5>

          <div className="job-meta">
            <span>
              <i className="bi bi-geo-alt"></i> {location}
            </span>
            <span>
              <i className="bi bi-briefcase"></i> {jobType}
            </span>
            <span>
              <i className="bi bi-clock"></i> {experience}
            </span>
          </div>

          <h6 className="job-salary">{salary}</h6>

          <p>{description}</p>
        </div>

        <div className="job-footer">
          <button className="apply-btn" onClick={() => setShowModal(true)}>
            Apply Now
            <i className="bi bi-arrow-right ms-2"></i>
          </button>
        </div>
      </div>

      <ApplyModal
        show={showModal}
        onClose={() => setShowModal(false)}
        job={job}
      />
    </>
  );
};

export default JobCard;
