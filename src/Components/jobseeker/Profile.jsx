
import { useState } from "react";
import "./profile.css";

function Profile() {
  const savedDetails = JSON.parse(localStorage.getItem("Details")) || {};
  const user = savedDetails.values || savedDetails;

  const fullname =
    user.fullname ||
    `${user.firstname || user.firstName || ""} ${user.lastname || user.lastName || ""}`.trim();

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <h2>My Profile</h2>
        <p>Manage your personal and professional information.</p>
      </div>

      {/* Profile Header */}
      <div className="profile-card">
        <div className="profile-avatar">
          <i className="bi bi-person"></i>
        </div>

        <div>
          <h4>{fullname || "Your Name"}</h4>
          <p>{user.jobtitle || "Job Seeker"}</p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="profile-card">
        <h5>Personal Information</h5>

        <div className="row g-4">
          <div className="col-md-6">
            <label>Full Name</label>
            <p>{fullname || "Not added"}</p>
          </div>

          <div className="col-md-6">
            <label>Email Address</label>
            <p>{user.email || "Not added"}</p>
          </div>

          <div className="col-md-6">
            <label>Phone Number</label>
            <p>{user.phonenumber || "Not added"}</p>
          </div>

          <div className="col-md-6">
            <label>Location</label>
            <p>{user.location || "Not added"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
