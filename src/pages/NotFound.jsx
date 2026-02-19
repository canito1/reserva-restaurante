import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="d-flex min-vh-100 align-items-center justify-content-center bg-secondary">
      <div className="text-center">
        <h1 className="mb-4 display-1 fw-bold">404</h1>
        <p className="mb-4 fs-4 text-muted">Oops! Page not found</p>
        <Link to="/" className="text-warning text-decoration-none">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

