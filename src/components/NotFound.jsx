import React from "react";
import "../CSS/notfound.css";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <main className="notfound-section" aria-labelledby="notfound-heading">
      <div className="notfound-card">
        <span className="notfound-code">404</span>
        <h1 id="notfound-heading" className="notfound-title">
          This task isn’t on your list.
        </h1>
        <p className="notfound-text">
          The page or link you’re looking for doesn’t exist, was moved, or may
          have been removed.
        </p>

        <div className="notfound-actions">
          <button
            type="button"
            className="notfound-btn notfound-btn--primary"
            onClick={handleGoHome}
          >
            Back to iTask
          </button>
        </div>
      </div>
    </main>
  );
}
