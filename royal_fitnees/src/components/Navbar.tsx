import ExitModal from "./ExitModal";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="header">
      <div className="logo">
        Royal <span>Fitness</span>
      </div>

      <nav className="navbar">
        <Link to="/home">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/review">Review</Link>

      {/* زر الخروج */}
        <ExitModal
          onConfirm={() => {
            localStorage.clear();
            sessionStorage.clear();
            window.location.replace("https://www.google.com");
          }}
        />
      </nav>
    </header>
  );
}

export default Navbar;
