
import {
  Form,
  Formik,
  Field,
  useFormik,
} from "formik";
import * as yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";

function Login() {
  const item = JSON.parse(localStorage.getItem("Details"));
  const navigate = useNavigate();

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
      if (
        !item ||
        !item.values ||
        item.values.email !== values.email ||
        item.values.password !== values.password
      ) {
        alert("Login Failed, Try signing up again.");
        navigate("/");
      } else {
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

          <div>
            <Field
              placeholder="Password"
              name={"password"}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="form-control form-control-lg"
            />
            {formik.touched.password && formik.errors.password && (
              <div className="text-danger small mt-1">
                {formik.errors.password}
              </div>
            )}
          </div>

          <div className="text-end mt-2">
            <Link to="/forgot-password" className="forgot-password-link">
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
