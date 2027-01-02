
import { Form, Formik, Field, useFormik } from "formik";
import * as yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSavedJobs } from "../../assets/store/savedjobs";
import { setViewedJobs } from "../../assets/store/viewedjobs";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: yup.object({
      email: yup
        .string()
        .email("Enter a valid email")
        .required("Email is required"),
      password: yup
        .string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    }),

    onSubmit: (values) => {
      const account = JSON.parse(
        localStorage.getItem(`Details_${values.email}`)
      );

      if (
        !account ||
        account.values.email !== values.email ||
        account.values.password !== values.password
      ) {
        alert("Login Failed. Check your email and password.");
      } else {
        // Remove any previous employer login
        localStorage.removeItem("currentEmployer");

        // Save the current jobseeker
        localStorage.setItem("currentUser", values.email);

        // Load this jobseeker's saved jobs
        const savedJobs =
          JSON.parse(
            localStorage.getItem(`savedJobs_${values.email}`)
          ) || [];

        // Load this jobseeker's viewed jobs
        const viewedJobs =
          JSON.parse(
            localStorage.getItem(`viewedJobs_${values.email}`)
          ) || [];

        dispatch(setViewedJobs(viewedJobs));
        dispatch(setSavedJobs(savedJobs));

        alert("Login Successful");
        navigate("/seeker/Dashboard");
      }
    },
  });

  return (
    <>
      <Formik>
        <Form onSubmit={formik.handleSubmit} className="login-form">
          <div>
            <Field
              placeholder="Email Address"
              type="email"
              name={"email"}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="form-control form-control-lg"
            />

            {formik.touched.email && formik.errors.email && (
              <div className="text-danger small mt-1">
                {formik.errors.email}
              </div>
            )}
          </div>

          <div className="position-relative">
            <Field
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="form-control form-control-lg"
            />

            <i
              className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            ></i>

            {formik.touched.password && formik.errors.password && (
              <div className="text-danger small mt-1">
                {formik.errors.password}
              </div>
            )}
          </div>

          <div className="text-end mt-2">
            <Link
              to="/register/forgot-password"
              className="forgot-password-link"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm fw-semibold mt-4"
          >
            <i className="bi bi-box-arrow-in-right me-2"></i>
            Login
          </button>
        </Form>
      </Formik>
    </>
  );
}

export default Login;
