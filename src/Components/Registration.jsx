import background from "/register-back.png";
import "./Register.css";
import { Link, Navigate, Outlet } from "react-router-dom";

function Register() {
  return (
    <>
      <section className="register">
        <div
          className="p-5 first-column register-fixed"
          style={{
            
            backgroundImage: `
      linear-gradient(135deg, rgba(17, 97, 218, 0.62), rgba(17, 133, 235, 0.46)),
      url('/register-back.png')
    `,
            backgroundSize: "cover",

            backgroundRepeat: "none",
            minHeight: "100vh",
            
          }}
        >
          <span className="text-black bg-white ps-4 p-3 fw-bold">
            <i className="bi bi-briefcase-fill text-primary fs-3"> </i>
            JobConnect
          </span>

          <div className="second-column">
            <h1>Your Next Opportunity Awaits.</h1>
            <p>
              Join our platform and take the next step in your career to find
              the perfect talent.{" "}
            </p>
          </div>
        </div>
        <div className="forms">
          <div className="pt-4 register-heading">
            <h2>Create Your Account</h2>
            <p>Choose your account type and fill in your details</p>
          </div>
          <div className="choose">
            <Link
              to="/register/seeker"
              className="job-holder d-block text-decoration-none h-100"
            >
              <div className=" text-black job-button card shadow-sm rounded-4 text-center">
                <div className="icon-circle mx-auto mb-3">
                  <i className="bi bi-person-fill fs-2 text-primary"></i>
                </div>
                <h4>Jobseeker</h4>
                <p>Find your own job</p>
              </div>
            </Link>
            <Link to="/register/employer" className="job-holder d-block text-decoration-none h-100">
              <div className=" text-black job-button card shadow-sm rounded-4 text-center">
                <div className="icon-circle mx-auto mb-3">
                    <i className="bi bi-building-fill fs-2 text-primary"></i>
                </div>
                
                <h4>Employer</h4>
                <p>Post jobs and find talent</p>
              </div>
            </Link>
          </div>
          <div className="out">
            <Outlet />
            
          </div>
        </div>
      </section>
    </>
  );
}
export default Register;
