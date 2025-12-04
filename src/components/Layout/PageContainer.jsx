import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const PageContainer = ({ children }) => {
  const navigate = useNavigate();
  const { activeRole } = useRole();

  return (
    <div className="page-container">
      <Navbar />

      <header className="header">
        <h1 className="app-title">Hospital Manager</h1>
        {activeRole && (
          <span className="role-label">
            {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)} Portal
          </span>
        )}
        <button className="back-btn" onClick={() => navigate("/")}>
          Back to Roles
        </button>
      </header>

      <main className="main-content">{children}</main>

      <Footer />
    </div>
  );
};
