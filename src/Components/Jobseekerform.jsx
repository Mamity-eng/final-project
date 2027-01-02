import {
  Form,
  Formik,
  Field,
  ErrorMessage,
  useFormik,
  validateYupSchema,
} from "formik";
import { useState } from "react";
import * as yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import "./seeker.css";
function Jobseeker() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [accountType, setaccountType] = useState("Job-seeker");
  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      phonenumber: "",
    },
    validationSchema: yup.object({
      firstname: yup.string().required("First name is required"),
      lastname: yup.string().required("Last name is required"),
      email: yup
        .string()
        .email("Enter a valid email")
        .required("Email is required"),
      password: yup
        .string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
      phonenumber: yup
        .string()
        .required("Phone number is required")
        .min(7, "Phone number must be at least 7 characters"),
    }),
    onSubmit: (values) => {
      const account = {
        values,
        accountType,
      };

      localStorage.setItem(
        `Details_${account.values.email}`,
        JSON.stringify(account),
      );
      alert("Your account has been created successfully!");
      navigate("/register/login");
    },
  });

  

  return (
    <>
      <Formik>
        <Form
          onSubmit={formik.handleSubmit}
          className="container py-4 jobseeker-form"
        >
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <Field
                placeholder="Firstname"
                name="firstname"
                value={formik.values.firstname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
              />
              {formik.touched.firstname && formik.errors.firstname && (
                <div className="text-danger small mt-1">
                  {formik.errors.firstname}
                </div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <Field
                placeholder="Lastname"
                name="lastname"
                value={formik.values.lastname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
              />
              {formik.touched.lastname && formik.errors.lastname && (
                <div className="text-danger small mt-1">
                  {formik.errors.lastname}
                </div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <Field
                placeholder="Email Address"
                name="email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
              />
              <div className="text-danger small mt-1">
                {formik.errors.email}
              </div>
            </div>
            <div className="position-relative col-12 col-md-6">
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
                  zIndex: 5,
                }}
              ></i>

              {formik.touched.password && formik.errors.password && (
                <div className="text-danger small mt-1">
                  {formik.errors.password}
                </div>
              )}
            </div>
            <div className="col-12 col-md-6">
              <Field
                placeholder="Enter your Phone Number"
                name="phonenumber"
                value={formik.values.phonenumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
              />
              {formik.touched.phonenumber && formik.errors.phonenumber && (
                <div className="text-danger small mt-1">
                  {formik.errors.phonenumber}
                </div>
              )}
            </div>
          </div>
          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm fw-semibold mt-5 mb-0"
          >
            <i className="bi bi-person-fill me-2"></i>
            Create Account
          </button>

          <p className="mt-3">
            Already have an account <Link to={"/register/login"}>Login</Link>
          </p>
        </Form>
      </Formik>
    </>
  );
}

export default Jobseeker;
