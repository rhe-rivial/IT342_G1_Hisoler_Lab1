import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

const Dashboard = () => {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const confirmLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="dashboard-wrapper">

      {/* NAVBAR */}
      <nav className="dashboard-nav">
        <h1>BoduBodu</h1>
        <button
          className="logout-btn"
          onClick={() => setShowLogoutModal(true)}
        >
          Logout
        </button>
      </nav>

      <div className="dashboard-content">

        <div className="welcome-section">
          <h2>Welcome back, {user.firstName}</h2>
          <p>Let’s push your limits today.</p>
        </div>

      </div>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="modal-overlay">
          <div className="logout-modal">
            <h3>Leaving already?</h3>
            <p>
              Are you sure you want to leave?
              <br />
              Keep up the consistency.
            </p>

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>

              <button
                className="danger-btn"
                onClick={confirmLogout}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
