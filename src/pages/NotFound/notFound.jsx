import { Link } from "react-router-dom";
import "./notFound.css";

const NotFound = () => (
  <main className="notfound-page">
    <p className="notfound-code">404</p>
    <h1 className="notfound-title">Page not found</h1>
    <p className="notfound-text">
      The page you are looking for doesn't exist or has moved.
    </p>
    <div className="notfound-actions">
      <Link to="/" className="notfound-btn primary">Go to Home</Link>
      <Link to="/get-demo" className="notfound-btn">View Products</Link>
    </div>
  </main>
);

export default NotFound;
