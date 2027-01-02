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
import { useNavigate,Link } from "react-router-dom";
import './employer.css'
function Employer() {
    const navigate  = useNavigate()
    const [showPassword, setShowPassword] = useState(false);
    const [accountType, setaccountType] = useState('Employer')
  const formik = useFormik({
    initialValues: {
      companyName: "",
      cpname: "",
      phonenumber: "",
      email: "",
      password: "",
      passwordConfirm: "",
    },
    validationSchema: yup.object({
      companyName: yup.string().trim().required("Company name is required"),

      cpname: yup.string().trim().required("Contact person name is required"),

      phonenumber: yup
        .string()
        .matches(/^[0-9+\-\s()]{7,20}$/, "Enter a valid phone number")
        .required("Phone number is required"),

      email: yup
        .string()
        .trim()
        .email("Enter a valid email address")
        .required("Email address is required"),

      password: yup
        .string()
        .min(8, "Password must be at least 8 characters")
        .matches(/[A-Z]/, "Include at least one uppercase letter")
        .matches(/[a-z]/, "Include at least one lowercase letter")
        .matches(/[0-9]/, "Include at least one number")
        .required("Password is required"),

      passwordConfirm: yup
        .string()
        .oneOf([yup.ref("password")], "Passwords must match")
        .required("Please confirm your password"),
    }),
    onSubmit:(values)=>{
        const account = {
            values,
            accountType
        };

        localStorage.setItem(`Employ-Details_${account.values.email}`, JSON.stringify(account))
        alert("Your account has been created successfully!")
        navigate("/register/employer/login")
    }
  });

  return (
    <>
      <Formik>
        <Form onSubmit={formik.handleSubmit} className="employer-form">
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <Field
                placeholder="Company's Name"
                name="companyName"
                value={formik.values.companyName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
              />
              {formik.touched.companyName && formik.errors.companyName && (
                <div className="text-danger small mt-1">
                  {formik.errors.companyName}
                </div>
              )}
            </div>
            <div className="col-12 col-md-6">
              <Field
                placeholder="Contact person name"
                name="cpname"
                value={formik.values.cpname}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
              />
              {formik.touched.cpname && formik.errors.cpname && (
                <div className="text-danger small mt-1">
                  {formik.errors.cpname}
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
              {formik.touched.email && formik.errors.email && (
                <div className="text-danger small mt-1">
                  {formik.errors.email}
                </div>
              )}
            </div>
            <div className="col-12 col-md-6">
              <Field
                placeholder="Phone number"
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
      zIndex: 5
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
              
                placeholder="Confirm password"
                name="passwordConfirm"
                type="password"
                value={formik.values.passwordConfirm}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="form-control form-control-lg"
              />
              {formik.touched.passwordConfirm &&
                formik.errors.passwordConfirm && (
                  <div className="text-danger small mt-1">
                    {formik.errors.passwordConfirm}
                  </div>
                )}
            </div>
          </div>
          <div className="mt-3 mb-3">
            <input
              type="checkbox"
              name="consent"
              className="form-check-input"
              checked={formik.values.consent}
              onChange={formik.handleChange}
            />

            <small className="ms-2">
              I agree to the{" "}
              <a href="#" className="text-decoration-none">
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-decoration-none">
                Privacy Policy
              </a>
            </small>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm fw-semibold mt-3"
              disabled={!formik.values.consent}
            >
              <i className="bi bi-person-fill me-2"></i>
              Register Account
            </button>

            <p className="mt-3">Already have an account <Link to={"/register/employer/login"}>Login</Link></p>
          </div>
        </Form>
      </Formik>
    </>
  );
}
export default Employer;
