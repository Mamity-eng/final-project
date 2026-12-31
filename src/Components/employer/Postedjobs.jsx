import { useState } from "react";
import EmployerJobCard from "./EmployerJobCard";
import { useSelector, useDispatch } from "react-redux";
import { deleteJob } from "../../assets/store/jobslice";
import ViewApplicants from "./Viewapplicants";
import "./postedjobs.css"
function Postedjobs() {
    

const [selectedJob, setSelectedJob] = useState(null);
    const jobs = useSelector((state) => state.job.jobs);
    const applications = useSelector(
        (state) => state.applications.applications
    );

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const employerJobs = jobs.filter(
        (job) => job.employerId === currentUser?.id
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
    }
};

    return (
        <div className="d-flex flex-wrap gap-4 data">

            {employerJobs.map((job) => {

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
            {
                selectedJob &&(
                    <ViewApplicants jobId={selectedJob}/>
                )
            }

        </div>
    );
}

export default Postedjobs;