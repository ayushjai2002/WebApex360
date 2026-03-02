import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">WebApex 360</h2>
      <div className="nav-links">
        <Link to="/">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/staffing">Staffing</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;