import { useState } from "react";
import { useNavigate } from "react-router-dom";

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const Register = () => {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState({ value: "", isTouched: false });
  const [role, setRole] = useState("role");

  const getIsFormValid = () =>
    firstName &&
    validateEmail(email) &&
    password.value.length >= 8 &&
    role !== "role";

  const clearForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword({ value: "", isTouched: false });
    setRole("role");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      first_name: firstName,
      last_name: lastName,
      email,
      username: email,
      password: password.value,
      role,
    };

    try {
      const response = await fetch("http://localhost:8000/auth/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration successful! Please login.");
        clearForm();
        navigate("/login");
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
        <h2 style={styles.heading}>Create Account</h2>
        <p style={styles.subtitle}>Join us and manage your policies easily</p>

        <div style={styles.row}>
          <div style={styles.field}>
            <label>First name *</label>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label>Last name</label>
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.field}>
          <label>Email address *</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Password *</label>
          <input
            type="password"
            value={password.value}
            onChange={(e) =>
              setPassword({ ...password, value: e.target.value })
            }
            onBlur={() =>
              setPassword({ ...password, isTouched: true })
            }
            placeholder="Password"
            style={styles.input}
          />
          {password.isTouched && password.value.length < 8 && (
            <p style={styles.error}>Password should have at least 8 characters</p>
          )}
        </div>

        <div style={styles.field}>
          <label>Role *</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.input}
          >
            <option value="role">Select role</option>
            <option value="customer">Customer</option>
            <option value="agent">Agent</option>
          </select>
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
          Create account
        </button>

        <p style={styles.footer}>
          Already have an account?{" "}
          <span
            style={styles.loginLink}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    width: "420px",
    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.25)",
    display: "flex",
    flexDirection: "column",
  },
  heading: { textAlign: "center", marginBottom: "10px" },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "30px",
  },
  field: { display: "flex", flexDirection: "column", marginBottom: "18px" },
  row: { display: "flex", gap: "15px" },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    outline: "none",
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
  loginLink: { color: "#2575fc", cursor: "pointer", fontWeight: "600" },
};

export default Register;
