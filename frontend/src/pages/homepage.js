import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import mainImage from "../assets/main-image.png";

const Homepage = () => {
  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.leftNav}>
          <img src={logo} alt="Logo" style={styles.logo} />
          <div style={styles.menuLinks}>
            <Link to="/" style={styles.navLink}>Home</Link>
            <Link to="/about" style={styles.navLink}>About</Link>
            <Link to="/services" style={styles.navLink}>Services</Link>
            <Link to="/contact" style={styles.navLink}>Contact</Link>
          </div>
        </div>

        <div style={styles.authLinks}>
          <Link to="/login" style={styles.link}>Login</Link>
          <Link to="/register" style={styles.link}>Register</Link>
          <Link to="/admin-login" style={styles.link}>Admin Login</Link> {/* Added */}
        </div>
      </nav>

      {/* Main content */}
      <main style={styles.main}>
        <div style={styles.content}>
          <h1 style={styles.heading}>Welcome to Insurance Manager</h1>
          <p style={styles.subHeading}>
            Manage your auto and customer policies easily. Track, create, and secure all your insurance needs in one place.
          </p>
          <img src={mainImage} alt="Main" style={styles.mainImage} />
          <div style={styles.buttonContainer}>
            <Link to="/register" style={styles.ctaButton}>Get Started</Link>
          </div>
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f4f6f8",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 50px",
    backgroundColor: "#ffffff",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
  },
  leftNav: {
    display: "flex",
    alignItems: "center",
    gap: "40px",
  },
  logo: {
    height: "50px",
  },
  menuLinks: {
    display: "flex",
    gap: "20px",
  },
  navLink: {
    textDecoration: "none",
    color: "#555",
    fontWeight: "bold",
    transition: "color 0.3s",
  },
  authLinks: {
    display: "flex",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    color: "#007BFF",
    fontWeight: "bold",
  },
  main: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "50px 20px",
  },
  content: {
    textAlign: "center",
    maxWidth: "800px",
  },
  heading: {
    fontSize: "48px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#333",
  },
  subHeading: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "30px",
  },
  mainImage: {
    width: "100%",
    maxWidth: "500px",
    height: "auto",
    borderRadius: "10px",
    marginBottom: "30px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
  },
  buttonContainer: {
    marginTop: "20px",
  },
  ctaButton: {
    backgroundColor: "#007BFF",
    color: "#fff",
    padding: "12px 30px",
    textDecoration: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
  },
};

export default Homepage;
