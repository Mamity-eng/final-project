import { useSelector } from "react-redux";
import JobCard from "../common/Jobcard";
import "./savedjobs.css"
function Savedjobs() {
    const savedJobs = useSelector((state) => state.savejobs.savejobs);
console.log("Saved Jobs:", savedJobs);
    return (
        <div className="container p-4">
            <h2>Saved Jobs</h2>
            <p>Your bookmarked jobs are listed here.</p>

            {savedJobs.length > 0 ? (
                <div className="saved-jobs-container">
    {savedJobs.map((job) => (
        <JobCard
            key={job.id}
            jobId={job.id}
            employerId={job.employerId}
            companyLogo={job.companyLogo}
            jobTitle={job.jobtitle}
            companyName={job.companyname}
            location={job.joblocation}
            jobType={job.employmenttype}
            salary={job.salaryrange}
            experience={job.experiencelevel}
            description={job.jobdescription}
            postedDate={job.posteddate}
        />
    ))}
</div>
            ) : (
                <p>You haven't saved any jobs yet.</p>
            )}
        </div>
    );
}

export default Savedjobs;