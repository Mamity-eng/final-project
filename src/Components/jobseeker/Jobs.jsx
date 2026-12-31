
import { useState } from "react";
import JobCard from "../common/Jobcard";
import { useSelector } from "react-redux";

function Jobs() {

    const jobs = useSelector((state) => state.job.jobs);
    const search = useSelector((state) => state.search.searchValue);

    const filteredJobs = jobs.filter((job) =>
        job.jobtitle.toLowerCase().includes(search.toLowerCase()) ||
        job.companyname.toLowerCase().includes(search.toLowerCase())
    );
    
    return (
        <>
            <div className="flex-wrap d-flex mt-3">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map((job) => (
                        <JobCard
                            key={job.id}
                            jobId={job.id}
                            companyLogo={job.companyLogo}
                            employerId={job.employerId}
                            jobTitle={job.jobtitle}
                            companyName={job.companyname}
                            location={job.joblocation}
                            jobType={job.employmenttype}
                            salary={job.salaryrange}
                            experience={job.experiencelevel}
                            description={job.jobdescription}
                            postedDate={job.posteddate}
                        
                        />
                     ))
                ) : (
                    <p>No jobs match your search.</p>
                )} 
            </div>
        </>
    );
}

export default Jobs;
