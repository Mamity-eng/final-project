import "../common/Search.css";
import { useSelector, useDispatch } from "react-redux";
import { setSearch } from "../../assets/store/search";
import { useNavigate } from "react-router-dom";

function Searchbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentUser = localStorage.getItem("currentUser");

  const profileDetails = currentUser
    ? JSON.parse(localStorage.getItem(`Details_${currentUser}`) || "null")
    : null;

  const user = profileDetails?.values || profileDetails || {};

  const search = useSelector(
    (state) => state.search.searchValue
  );

  return (
    <div className="searchbar-container">

      <div className="input-group search-box">
        <span className="input-group-text">
          <i className="bi bi-search"></i>
        </span>

        <input
          type="search"
          className="form-control"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder="Search for jobs..."
          onClick={() => navigate("/seeker/dashboard/jobs")}
        />
      </div>

      <div className="search-profile">
        <div className="profile-icon">
          <i className="bi bi-person-fill"></i>
        </div>

        <div className="profile-info">
          <strong>
            {user.firstname} {user.lastname}
          </strong>

          <span>{user.email}</span>
        </div>
      </div>

    </div>
  );
}

export default Searchbar;