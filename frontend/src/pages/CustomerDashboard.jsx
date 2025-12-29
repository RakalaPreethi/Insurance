import React from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CustomerDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = async () => {
    const accessToken = localStorage.getItem("access_token");
    const refreshToken = localStorage.getItem("refresh_token");

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/logout/",
        { refresh: refreshToken },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      // Clear frontend auth no matter what
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");

      navigate("/");
    }
  };

  return (
    <div style={styles.container}>
      {/* Top bar */}
      <div style={styles.topBar}>
        <button style={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <h1 style={styles.heading}>Customer Dashboard</h1>

      <div style={styles.card}>
        <p style={styles.subtitle}>Manage and explore your insurance policies</p>

        <div style={styles.buttonContainer}>
          <button
            style={{ ...styles.button, background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)" }}
            onClick={() => navigate("/viewpolicies")}
          >
            View Policies
          </button>

          <button
            style={{ ...styles.button, background: "linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)" }}
            onClick={() => navigate("/selectpolicy")}
          >
            Select New Policy
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    background: "linear-gradient(to right, #f9f9f9, #e0f7fa)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "20px",
    position: "relative",
  },

  topBar: {
    width: "100%",
    display: "flex",
    justifyContent: "flex-end",
    padding: "10px 20px",
  },

  logoutButton: {
    padding: "10px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)",
    color: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },

  heading: {
    fontSize: "48px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "40px",
  },

  card: {
    backgroundColor: "#fff",
    padding: "50px",
    borderRadius: "20px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
    textAlign: "center",
    maxWidth: "700px",
    width: "100%",
  },

  subtitle: {
    fontSize: "20px",
    color: "#555",
    marginBottom: "40px",
  },

  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    flexWrap: "wrap",
  },

  button: {
    padding: "25px 50px",
    fontSize: "22px",
    fontWeight: "bold",
    borderRadius: "15px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
};

export default CustomerDashboard;
