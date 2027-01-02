
import {
  Form,
  Formik,
  Field,
  useFormik,
} from "formik";
import { useState } from "react";
import * as yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import "./emplogin.css";

function Emplogin() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      companyName: "",
      email: "",
      password: "",
    },

    validationSchema: yup.object({
      companyName: yup.string().trim().required("Company name is required"),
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
        localStorage.getItem(`Employ-Details_${values.email}`)
      );

      if (
        !account ||
        account.values.email !== values.email ||
        account.values.password !== values.password ||
        account.values.companyName !== values.companyName
      ) {
        alert("Login Failed. Check your company name, email and password.");
      } else {
        // Remove any previous jobseeker login
        localStorage.removeItem("currentUser");

        // Save the current employer
        localStorage.setItem("currentEmployer", values.email);

        alert("Login Successful");
        navigate("/employer/dashboard");
      }
    },
  });

  return (
    <>
      <Formik>
        <Form onSubmit={formik.handleSubmit} className="emplogin-form">
          <div>
            <Field
              placeholder="Company's Name"
              name={"companyName"}
              value={formik.values.companyName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="form-control form-control-lg m-2"
            />
            {formik.touched.companyName && formik.errors.companyName && (
              <div className="text-danger small mt-1">
                {formik.errors.companyName}
              </div>
            )}
          </div>

          <div>
            <Field
              placeholder="Email Address"
              name={"email"}
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="form-control form-control-lg m-2"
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
            className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm fw-semibold mt-5 mb-0"
          >
            <i className="bi bi-person-fill me-2"></i>
            Login
          </button>
        </Form>
      </Formik>
    </>
  );
}

export default Emplogin;
