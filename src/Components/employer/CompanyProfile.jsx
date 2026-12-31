
import "./companyprofile.css";

function CompanyProfile() {
    const details = JSON.parse(
        localStorage.getItem("Employ-Details") || "null"
    );

    const company = details?.values || {};

    return (
        <div className="company-profile">

            <h3 className="company-page-title">Company Profile</h3>
            <p className="company-subtitle">
                View your company information
            </p>

            {/* Company Header */}
            <div className="company-profile-card">
                <div className="company-header">
                    <div className="company-avatar">
                        <i className="bi bi-building"></i>
                    </div>

                    <div>
                        <h4>{company.companyName || "Company Name"}</h4>
                        <p>Registered Employer</p>
                    </div>
                </div>
            </div>

            {/* Company Information */}
            <div className="company-profile-card">
                <h5>Company Information</h5>

                <div className="row g-4 mt-2">
                    <div className="col-md-6">
                        <label>Company Name</label>
                        <p>{company.companyName || "Not provided"}</p>
                    </div>

                    <div className="col-md-6">
                        <label>Contact Person</label>
                        <p>{company.cpname || "Not provided"}</p>
                    </div>

                    <div className="col-md-6">
                        <label>Email Address</label>
                        <p>{company.email || "Not provided"}</p>
                    </div>

                    <div className="col-md-6">
                        <label>Phone Number</label>
                        <p>{company.phonenumber || "Not provided"}</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default CompanyProfile;
