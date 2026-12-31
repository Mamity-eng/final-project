import { useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Header from "./Header";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const jobs = useSelector((state) => state.job.jobs);

  return (
    <>
      <Header />

      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>
            Find Your <span>Dream Job</span>
            <br />
            With JobConnect
          </h1>

          <p>
            Discover exciting career opportunities, connect with employers, and
            take the next step towards your future.
          </p>

          <div className="hero-buttons">
            <button
              className="browse-btn"
              onClick={() =>
                document.getElementById("jobs")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Browse Jobs
              <i className="bi bi-arrow-right ms-2"></i>
            </button>

            <button
              className="create-btn"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>
          </div>
        </div>
      </section>

      <section id="jobs" className="popular-jobs">
        <div className="jobs-heading">
          <span>OPPORTUNITIES</span>
          <h2>Explore Popular Jobs</h2>
          <p>
            Discover exciting opportunities and take the next step towards
            building your career.
          </p>
        </div>

        {jobs.length === 0 ? (
          <div className="jobs-empty">
            <div className="empty-icon">
              <i className="bi bi-briefcase"></i>
            </div>
            <h4>No Jobs Available Yet</h4>
            <p>
              New opportunities will appear here when employers start posting
              jobs.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {jobs.slice(0, 6).map((job) => (
              <div className="col-md-6 col-xl-4" key={job.id}>
                <div className="job-card">
                  <div className="job-card-icon">
                    <i className="bi bi-building"></i>
                  </div>

                  <h4>{job.jobtitle}</h4>
                  <p>{job.companyname}</p>

                  <div className="job-details">
                    <span>
                      <i className="bi bi-geo-alt"></i>
                      {job.joblocation}
                    </span>

                    <span>
                      <i className="bi bi-clock"></i>
                      {job.employmenttype}
                    </span>
                  </div>

                  <Link to="/register">
                    View Job <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-content">
            <span className="about-label">ABOUT JOBCONNECT</span>

            <h2>
              Connecting Talent With
              <span> Opportunities</span>
            </h2>

            <p>
              JobConnect is a job platform designed to bring jobseekers and
              employers together. We make it easier for people to discover
              career opportunities and for companies to find the right talent.
            </p>

            <p>
              Whether you are searching for your next career opportunity or
              looking for talented individuals to join your team, JobConnect
              helps make the process easier.
            </p>

            <button className="about-btn" onClick={() => navigate("/register")}>
              Get Started
              <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </div>

          <div className="about-features">
            <div className="about-feature">
              <div className="about-icon">
                <i className="bi bi-search"></i>
              </div>
              <h4>Discover Opportunities</h4>
              <p>Explore available jobs that match your career interests.</p>
            </div>

            <div className="about-feature">
              <div className="about-icon">
                <i className="bi bi-people-fill"></i>
              </div>
              <h4>Connect With Employers</h4>
              <p>
                Make it easier to connect with companies searching for talent.
              </p>
            </div>

            <div className="about-feature">
              <div className="about-icon">
                <i className="bi bi-send-check-fill"></i>
              </div>
              <h4>Apply With Ease</h4>
              <p>Submit applications and keep track of your progress.</p>
            </div>

            <div className="about-feature">
              <div className="about-icon">
                <i className="bi bi-building-check"></i>
              </div>
              <h4>Find Great Talent</h4>
              <p>Help employers post jobs and review applicants.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>
            Contact <span>JobConnect</span>
          </h2>
          <p>
            Have a question or need assistance? We are here to help. Send us a
            message and we will get back to you.
          </p>
        </div>

        <div className="contact-container">
          {/* Contact Information */}
          <div className="contact-info">
            <span className="contact-small-title">CONTACT INFORMATION</span>

            <h3>Let's Start a Conversation</h3>

            <p className="contact-description">
              Whether you are searching for a job or looking for talented
              individuals, JobConnect is here to make your journey easier.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <div>
                  <h5>Email Address</h5>
                  <p>mamoyeloenoch@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div>
                  <h5>Phone Number</h5>
                  <p>+234 811 989 5623</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div>
                  <h5>Location</h5>
                  <p>Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="contact-bottom-text">
              <i className="bi bi-chat-dots-fill"></i>
              We are always happy to hear from you.
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="contact-form"
            action="https://formspree.io/f/xdezjlyo"
            method="POST"
          >
            <div className="form-heading">
              <h3>Send Us a Message</h3>
              <p>Fill in the form below and we will receive your message.</p>
            </div>

            <input
              type="hidden"
              name="_subject"
              value="New JobConnect Contact Message"
            />

            <div className="contact-form-row">
              <div className="contact-input">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="contact-input">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-input">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What is your message about?"
                required
              />
            </div>

            <div className="contact-input">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <i className="bi bi-send-fill ms-2"></i>
            </button>

            <p className="contact-form-note">
              <i className="bi bi-shield-check me-2"></i>
              Your information will only be used to respond to your message.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h4>
          <i className="bi bi-briefcase-fill"></i> JobConnect
        </h4>

        <p>Connecting talent with opportunities.</p>

        <div className="footer-links">
          <div className="footer-links">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("home")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Home
            </a>

            <a
              href="#jobs"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("jobs")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Jobs
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              About
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} JobConnect. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
