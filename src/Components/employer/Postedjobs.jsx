
import { useState } from "react";
import EmployerJobCard from "./EmployerJobCard";
import { useSelector, useDispatch } from "react-redux";
import { deleteJob } from "../../assets/store/jobslice";
import ViewApplicants from "./Viewapplicants";
import "./postedjobs.css";

function Postedjobs() {
    const [selectedJob, setSelectedJob] = useState(null);

    const jobs = useSelector((state) => state.job.jobs);

    const applications = useSelector(
        (state) => state.applications.applications
    );

    // Get the currently logged-in employer's email
    const currentEmployer = localStorage.getItem("currentEmployer");

    // Display only jobs posted by this employer
    const employerJobs = jobs.filter(
        (job) => job.employerId === currentEmployer
    );

    const dispatch = useDispatch();

    const handleView = (id) => {
        setSelectedJob(id);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (confirmDelete) {
            dispatch(deleteJob(id));

            // Close applicants view if the deleted job was selected
            if (selectedJob === id) {
                setSelectedJob(null);
            }
        }
    };

    return (
        <div className="d-flex flex-wrap gap-4 data">

            {employerJobs.map((job) => {

                // Count applications for this particular job
                const applicationCount = applications.filter(
                    (app) => app.jobId === job.id
                ).length;

                return (
                    <EmployerJobCard
                        key={job.id}
                        jobId={job.id}
                        jobTitle={job.jobtitle}
                        companyName={job.companyname}
                        companyLogo={job.companyLogo}
                        location={job.joblocation}
                        jobType={job.employmenttype}
                        salary={job.salaryrange}
                        postedDate={job.posteddate}
                        applicationCount={applicationCount}
                        onDelete={handleDelete}
                        onView={handleView}
                    />
                );
            })}

            {employerJobs.length === 0 && (
                <div className="text-center w-100 py-5">
                    <i className="bi bi-briefcase fs-1 text-secondary"></i>
                    <h5 className="mt-3">No Jobs Posted Yet</h5>
                    <p className="text-muted">
                        Your job postings will appear here.
                    </p>
                </div>
            )}

            {selectedJob && (
                <ViewApplicants jobId={selectedJob} />
            )}

        </div>
    );
}

export default Postedjobs;
