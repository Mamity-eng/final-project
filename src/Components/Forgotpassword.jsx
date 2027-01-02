
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./forgotpassword.css";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [userKey, setUserKey] = useState("");
    const [step, setStep] = useState(1);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    // Check if email exists
    const handleEmailSubmit = (e) => {
        e.preventDefault();

        const enteredEmail = email.trim();

        const seekerKey = `Details_${enteredEmail}`;
        const employerKey = `Employ-Details_${enteredEmail}`;

        const seeker = JSON.parse(
            localStorage.getItem(seekerKey) || "null"
        );

        const employer = JSON.parse(
            localStorage.getItem(employerKey) || "null"
        );

        if (seeker?.values?.email === enteredEmail) {
            setUserKey(seekerKey);
            setStep(2);
            setMessage("");
        }
        else if (employer?.values?.email === enteredEmail) {
            setUserKey(employerKey);
            setStep(2);
            setMessage("");
        }
        else {
            setMessage("Email address not found.");
        }
    };

    // Update password
    const handlePasswordSubmit = (e) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        if (newPassword.length < 6) {
            setMessage("Password must be at least 6 characters.");
            return;
        }

        const user = JSON.parse(
            localStorage.getItem(userKey) || "null"
        );

        if (!user) {
            setMessage("Account not found. Please try again.");
            setStep(1);
            return;
        }

        user.values.password = newPassword;

        localStorage.setItem(userKey, JSON.stringify(user));

        alert("Password changed successfully!");

        navigate("/register/login");
    };

    return (
        <div className="forgot-page">
            <div className="forgot-card">

                <div className="forgot-icon">
                    <i className="bi bi-lock-fill"></i>
                </div>

                {step === 1 ? (
                    <>
                        <h3>Forgot Password?</h3>

                        <p>
                            Enter your registered email address
                            to find your account.
                        </p>

                        <form onSubmit={handleEmailSubmit}>
                            <label>Email Address</label>

                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setMessage("");
                                }}
                                required
                            />

                            <button className="btn btn-primary w-100 mt-4">
                                Find Account
                            </button>
                        </form>
                    </>
                ) : (
                    <>
                        <h3>Change Password</h3>

                        <p>
                            Enter your new password below.
                        </p>

                        <form onSubmit={handlePasswordSubmit}>
                            <label>New Password</label>

                            <input
                                type="password"
                                className="form-control mb-3"
                                placeholder="Enter new password"
                                value={newPassword}
                                onChange={(e) => {
                                    setNewPassword(e.target.value);
                                    setMessage("");
                                }}
                                required
                            />

                            <label>Confirm Password</label>

                            <input
                                type="password"
                                className="form-control"
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    setMessage("");
                                }}
                                required
                            />

                            <button className="btn btn-primary w-100 mt-4">
                                Change Password
                            </button>
                        </form>
                    </>
                )}

                {message && (
                    <p className="text-danger mt-3 mb-0">
                        {message}
                    </p>
                )}

                <Link to="/login" className="back-login">
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Login
                </Link>

            </div>
        </div>
    );
}

export default ForgotPassword;
