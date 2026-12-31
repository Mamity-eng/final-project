
import { Link, useNavigate } from "react-router-dom";

function Notfound() {
  const navigate = useNavigate();

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
        padding: "20px",
      }}
    >
      <div
        className="bg-white shadow-lg rounded-4 p-5"
        style={{
          maxWidth: "550px",
          width: "100%",
        }}
      >
        <div
          className="mx-auto mb-4 d-flex align-items-center justify-content-center rounded-4"
          style={{
            width: "100px",
            height: "100px",
            background: "#eff6ff",
          }}
        >
          <i
            className="bi bi-exclamation-circle-fill"
            style={{
              fontSize: "45px",
              color: "#2563eb",
            }}
          ></i>
        </div>

        <h1
          className="fw-bold mb-2"
          style={{
            fontSize: "85px",
            color: "#2563eb",
          }}
        >
          404
        </h1>

        <h3 className="fw-bold mb-3" style={{ color: "#172554" }}>
          Page Not Found
        </h3>

        <p className="text-secondary mb-4" style={{ fontSize: "15px" }}>
          Sorry! The page you are looking for doesn't exist or may have been
          moved.
        </p>

        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline-primary rounded-3 px-4 py-2 fw-semibold"
          >
            <i className="bi bi-arrow-left me-2"></i>
            Go Back
          </button>

          <Link
            to="/"
            className="btn btn-primary rounded-3 px-4 py-2 fw-semibold"
            style={{
              background: "linear-gradient(135deg, #172554, #2563eb)",
              border: "none",
            }}
          >
            <i className="bi bi-house-fill me-2"></i>
            Go Home
          </Link>
        </div>

        <p className="mt-4 mb-0 small text-secondary">
          <i className="bi bi-briefcase-fill text-primary me-1"></i>
          JobConnect
        </p>
      </div>
    </div>
  );
}

export default Notfound;
