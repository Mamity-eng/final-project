import { useState } from "react";
import "./headeremploy.css"
import { useSelector, useDispatch } from "react-redux"
import { setSearch } from "../../assets/store/search";
import { useNavigate } from "react-router-dom";
function Employerheader() {
    
    const profileDetails = localStorage.getItem("Employ-Details")
    const navigate = useNavigate();
    let user = JSON.parse(profileDetails)
    const dispatch = useDispatch()
    const search = useSelector(
        (state)=> state.search.searchValue
    )
    
  return (
    <>
      <div className="search-container">

        <div className="input-group search-box">
          <span className="input-group-text">
            <i className="bi bi-search"></i>
          </span>

          <input
            type="search"
            className="form-control"
            value={search}
            onChange={(e)=>dispatch(setSearch(e.target.value))}
            placeholder="Search for jobs..."
            onClick={() => navigate("/employer/dashboard/jobs")}
          />
        </div>
        <div className="search-profile">
            <div className="profile-icon">
                <i className="bi bi-person-fill"></i>
            </div>
            <div className="profile-info">
          <strong>
            {user.values.companyName}
          </strong>
          <span>{user.values.email}</span>
        </div>
        </div>
      </div>
    </>
  );
}
export default Employerheader
