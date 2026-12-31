import "./welcomecard.css"
import { useNavigate } from "react-router-dom";
function Welcomecard() {
    const navigate = useNavigate();
    const details = JSON.parse(localStorage.getItem("Employ-Details"));

    return (
        <div className="employer-welcome">
            <div>
                <h2>
                    Welcome back,
                    <span className="employer-name">
                        {" "}{details?.values?.companyName || "Employer"}!
                    </span>
                </h2>

                <p>
                    Manage your job postings, review applicants, and find
                    the right talent for your company.
                </p>

                <button
                    className="btn btn-light mt-2"
                    onClick={() => navigate("/employer/dashboard/postjob")}
                >
                    <i className="bi bi-plus-circle me-2"></i>
                    Post a New Job
                </button>
            </div>
        </div>
    );
}

export default Welcomecard;