import { useState } from "react";
import { useNavigate } from "react-router-dom";

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const PasswordErrorMessage = () => (
  <p style={styles.error}>Password should have at least 8 characters</p>
);

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState({ value: "", isTouched: false });

  const getIsFormValid = () => validateEmail(email) && password.value.length >= 8;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password: password.value,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save JWT tokens in localStorage
        localStorage.setItem("access_token", data.token.access);
        localStorage.setItem("refresh_token", data.token.refresh);
        alert("Login successful!");
        navigate("/customer-dashboard");
      } else {
        alert(JSON.stringify(data));
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2 style={styles.heading}>Login</h2>
        <p style={styles.subtitle}>Enter your credentials to continue</p>

        <div style={styles.field}>
          <label>Email address <sup>*</sup></label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Password <sup>*</sup></label>
          <input
            type="password"
            value={password.value}
            onChange={(e) =>
              setPassword({ ...password, value: e.target.value })
            }
            onBlur={() => setPassword({ ...password, isTouched: true })}
            placeholder="Password"
            style={styles.input}
          />
          {password.isTouched && password.value.length < 8 && <PasswordErrorMessage />}
        </div>

        <button
          type="submit"
          disabled={!getIsFormValid()}
          style={{
            ...styles.button,
            opacity: getIsFormValid() ? 1 : 0.6,
            cursor: getIsFormValid() ? "pointer" : "not-allowed",
          }}
        >
          Login
        </button>

        <p style={styles.footer}>
          Don't have an account?{" "}
          <span
            style={styles.registerLink}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ff416c, #ff4b2b)",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    width: "400px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
  },
  heading: { textAlign: "center", marginBottom: "10px" },
  subtitle: { textAlign: "center", color: "#666", marginBottom: "25px" },
  field: { display: "flex", flexDirection: "column", marginBottom: "18px" },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
    marginTop: "5px",
  },
  error: { color: "#dc3545", fontSize: "13px", marginTop: "5px" },
  button: {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    transition: "all 0.2s ease",
  },
  footer: { textAlign: "center", marginTop: "20px", fontSize: "14px" },
  registerLink: { color: "#2575fc", cursor: "pointer", fontWeight: "600" },
};

export default Login;
