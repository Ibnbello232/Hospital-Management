import "./Navbar.css";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <h2 className="nav-title">Zentrium Hospital Management</h2>

      {user && (
        <div className="nav-right">
          <span className="nav-user">Logged in as: {user.role}</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
