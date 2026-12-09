
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-icon">
          <AlertTriangle size={38} />
        </div>

        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Sorry! The page you are looking for doesn't exist
          or is currently unavailable.
        </p>

        <div className="not-found-actions">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
            Go Back
          </button>

          <button onClick={() => navigate("/dashboard")}>
            <Home size={18} />
            Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
