
import { useFormik } from "formik";
import * as yup from "yup";
import { addApplication } from "../../assets/store/application";
import { useDispatch, useSelector } from "react-redux";
import { addViewedJob } from "../../assets/store/viewedjobs";

function ApplyModal({ show, onClose, job }) {
  const dispatch = useDispatch();

  // Get the currently logged-in jobseeker
  const currentUser = localStorage.getItem("currentUser");

  const applications = useSelector(
    (state) => state.applications.applications
  );

  const applicantId = currentUser;

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      phone: "",
      coverletter: "",
      experiencelevel: "",
    },

    validationSchema: yup.object({
      fullname: yup.string().trim().required("Full name is required"),
      email: yup.string().email("Invalid email").required("Email is required"),
      phone: yup.string().required("Phone number is required"),
      coverletter: yup.string().required("Cover letter is required"),
      experiencelevel: yup.string().required("Select your experience level"),
    }),

    onSubmit: (values) => {
      if (!currentUser) {
        alert("Please log in as a jobseeker before applying.");
        return;
      }

      if (!job.employerId) {
        alert("This job does not have an employer account assigned.");
        return;
      }

      const alreadyApplied = applications.some(
        (app) =>
          app.jobId === job.id &&
          app.applicantId === applicantId
      );

      if (alreadyApplied) {
        alert("You have already applied for this job.");
        onClose();
        return;
      }

      const newApplication = {
        ...values,
        id: Date.now(),
        jobId: job.id,
        jobTitle: job.jobtitle,
        companyName: job.companyname,

        // Identify both accounts
        employerId: job.employerId,
        applicantId: applicantId,

        status: "pending",
        appliedDate: new Date().toLocaleDateString(),
      };

      dispatch(addApplication(newApplication));

      dispatch(
        addViewedJob({
          id: job.id,
          jobTitle: job.jobtitle,
          companyName: job.companyname,
        })
      );

      console.log("Application submitted:", newApplication);

      formik.resetForm();
      alert("Your application has been submitted successfully!");
      onClose();
    },
  });

  if (!show || !job) return null;

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ background: "rgba(0,0,0,0.6)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content rounded-4">

          <div className="modal-header">
            <div>
              <h5 className="modal-title fw-bold">Apply for Job</h5>
              <small className="text-muted">
                {job.jobtitle} at {job.companyname}
              </small>
            </div>

            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <form onSubmit={formik.handleSubmit}>
            <div className="modal-body">

              <div className="mb-3">
                <label className="form-label">Full Name</label>

                <input
                  type="text"
                  name="fullname"
                  className="form-control"
                  placeholder="Enter your full name"
                  {...formik.getFieldProps("fullname")}
                />

                {formik.touched.fullname && formik.errors.fullname && (
                  <div className="text-danger small">
                    {formik.errors.fullname}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  {...formik.getFieldProps("email")}
                />

                {formik.touched.email && formik.errors.email && (
                  <div className="text-danger small">
                    {formik.errors.email}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Enter your phone number"
                  {...formik.getFieldProps("phone")}
                />

                {formik.touched.phone && formik.errors.phone && (
                  <div className="text-danger small">
                    {formik.errors.phone}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Cover Letter</label>

                <textarea
                  name="coverletter"
                  className="form-control"
                  rows="4"
                  placeholder="Tell the employer why you're suitable..."
                  {...formik.getFieldProps("coverletter")}
                ></textarea>

                {formik.touched.coverletter && formik.errors.coverletter && (
                  <div className="text-danger small">
                    {formik.errors.coverletter}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Experience Level</label>

                <select
                  name="experiencelevel"
                  className="form-select"
                  {...formik.getFieldProps("experiencelevel")}
                >
                  <option value="">Select experience level</option>
                  <option value="Beginner Level">Beginner Level</option>
                  <option value="Intermediate Level">Intermediate Level</option>
                  <option value="Senior Level">Senior Level</option>
                </select>

                {formik.touched.experiencelevel &&
                  formik.errors.experiencelevel && (
                    <div className="text-danger small">
                      {formik.errors.experiencelevel}
                    </div>
                  )}
              </div>

            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-light"
                onClick={onClose}
              >
                Cancel
              </button>

              <button type="submit" className="btn btn-primary">
                Submit Application
                <i className="bi bi-send-fill ms-2"></i>
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyModal;
