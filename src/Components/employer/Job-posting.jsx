
import {
  Form,
  Formik,
  Field,
  useFormik,
} from "formik";

import "./job-post.css";
import * as yup from "yup";
import { useDispatch } from "react-redux";
import { addJob } from "../../assets/store/jobslice";

function Jobpostingform() {
  const currentEmployer = localStorage.getItem("currentEmployer");

  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      jobtitle: "",
      companyLogo: "",
      companyname: "",
      jobcategory: "",
      joblocation: "",
      employmenttype: "",
      salaryrange: "",
      experiencelevel: "",
      jobdescription: "",
      posteddate: "",
      qualifications: "",
    },

    validationSchema: yup.object({
      jobtitle: yup.string().trim().required("Job title is required"),
      companyname: yup.string().trim().required("Company name is required"),
      jobcategory: yup.string().trim().required("Job category is required"),
      joblocation: yup.string().trim().required("Job location is required"),
      employmenttype: yup.string().trim().required("Employment type is required"),
      salaryrange: yup.string().trim().required("Salary range is required"),
      experiencelevel: yup.string().trim().required("Experience level is required"),
      jobdescription: yup.string().trim().required("Job description is required"),
      qualifications: yup.string().trim().required("Qualifications are required"),
    }),

    onSubmit: (values) => {
      if (!currentEmployer) {
        alert("Please log in before posting a job.");
        return;
      }

      const newJob = {
        ...values,
        id: Date.now(),
        employerId: currentEmployer,
        posteddate: new Date().toLocaleDateString(),
      };

      dispatch(addJob(newJob));

      formik.resetForm();

      alert("You have successfully posted a job opportunity");

      console.log("Job dispatched:", newJob);
    },
  });

  return (
    <div className="job-post-container">
      <div className="job-post-card">

        <div className="job-post-heading">
          <div>
            <h3>Post a Job</h3>
            <p>Fill in the details below to create a new job opportunity.</p>
          </div>

          <i className="bi bi-briefcase-fill"></i>
        </div>

        <Formik>
          <Form onSubmit={formik.handleSubmit}>
            <div className="row g-3">

              <div className="col-12 col-md-6">
                <label className="form-label">Job Title</label>

                <Field
                  placeholder="Job Title"
                  name="jobtitle"
                  value={formik.values.jobtitle}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                />

                {formik.touched.jobtitle && formik.errors.jobtitle && (
                  <div className="text-danger small mt-1">
                    {formik.errors.jobtitle}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Company Name</label>

                <Field
                  placeholder="Company Name"
                  name="companyname"
                  value={formik.values.companyname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                />

                {formik.touched.companyname && formik.errors.companyname && (
                  <div className="text-danger small mt-1">
                    {formik.errors.companyname}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Company Logo</label>

                <input
                  type="file"
                  accept="image/*"
                  className="form-control form-control-lg"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      const reader = new FileReader();

                      reader.onloadend = () => {
                        formik.setFieldValue("companyLogo", reader.result);
                      };

                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Job Category</label>

                <Field
                  placeholder="Job Category"
                  name="jobcategory"
                  value={formik.values.jobcategory}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                />

                {formik.touched.jobcategory && formik.errors.jobcategory && (
                  <div className="text-danger small mt-1">
                    {formik.errors.jobcategory}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Job Location</label>

                <Field
                  placeholder="Job Location"
                  name="joblocation"
                  value={formik.values.joblocation}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                />

                {formik.touched.joblocation && formik.errors.joblocation && (
                  <div className="text-danger small mt-1">
                    {formik.errors.joblocation}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Employment Type</label>

                <select
                  name="employmenttype"
                  value={formik.values.employmenttype}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                >
                  <option value="">Select Employment Type</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Internship">Internship</option>
                </select>

                {formik.touched.employmenttype && formik.errors.employmenttype && (
                  <div className="text-danger small mt-1">
                    {formik.errors.employmenttype}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Salary Range</label>

                <Field
                  placeholder="Salary Range"
                  name="salaryrange"
                  value={formik.values.salaryrange}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                />

                {formik.touched.salaryrange && formik.errors.salaryrange && (
                  <div className="text-danger small mt-1">
                    {formik.errors.salaryrange}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Experience Level</label>

                <select
                  name="experiencelevel"
                  value={formik.values.experiencelevel}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                >
                  <option value="">Select Experience Level</option>
                  <option value="beginner">Beginner level (0-1 year)</option>
                  <option value="intermediate">Intermediate level (2-3 years)</option>
                  <option value="senior">Senior level (4-5 years)</option>
                </select>

                {formik.touched.experiencelevel && formik.errors.experiencelevel && (
                  <div className="text-danger small mt-1">
                    {formik.errors.experiencelevel}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Qualifications</label>

                <Field
                  placeholder="Qualifications.."
                  name="qualifications"
                  value={formik.values.qualifications}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control form-control-lg"
                />

                {formik.touched.qualifications && formik.errors.qualifications && (
                  <div className="text-danger small mt-1">
                    {formik.errors.qualifications}
                  </div>
                )}
              </div>

            </div>

            <div className="mt-3">
              <label className="form-label">Job Description</label>

              <textarea
                placeholder="Job Description..."
                name="jobdescription"
                value={formik.values.jobdescription}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
                rows="5"
              ></textarea>

              {formik.touched.jobdescription && formik.errors.jobdescription && (
                <div className="text-danger small mt-1">
                  {formik.errors.jobdescription}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="post-job-btn mt-4"
            >
              Post Job <i className="bi bi-send-fill ms-2"></i>
            </button>

          </Form>
        </Formik>

      </div>
    </div>
  );
}

export default Jobpostingform;
