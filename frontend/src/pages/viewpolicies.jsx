// ViewPolicies.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewPolicies = () => {
  const [policies, setPolicies] = useState([]);
  const accessToken = localStorage.getItem("access_token");

  // Fetch user's policies
  const fetchPolicies = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/policy/customer-policies/",
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setPolicies(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch your policies");
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Your Policies</h1>

      {policies.length === 0 ? (
        <p style={styles.noPolicies}>You don't have any policies yet.</p>
      ) : (
        <div style={styles.policiesContainer}>
          {policies.map((p) => (
            <div
              key={p.id}
              style={{
                ...styles.policyCard,
                borderColor: p.is_active ? "#28a745" : "#ccc",
              }}
            >
              <h3>{p.policy_name}</h3>
              <p>
                Type: <strong>{p.policy_type}</strong>
              </p>
              <p>
                Base Premium: <strong>${p.base_premium}</strong>
              </p>
              <p>
                Status:{" "}
                <strong style={{ color: p.is_active ? "#28a745" : "#6c757d" }}>
                  {p.is_active ? "Active" : "Inactive"}
                </strong>
              </p>
              <p>
                Start Date: {p.start_date ? new Date(p.start_date).toLocaleDateString() : "-"}
              </p>
              <p>
                End Date: {p.end_date ? new Date(p.end_date).toLocaleDateString() : "-"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: "20px", fontFamily: "Arial, sans-serif", minHeight: "100vh", backgroundColor: "#f0f8ff" },
  heading: { textAlign: "center", fontSize: "36px", marginBottom: "30px", color: "#343a40" },
  noPolicies: { textAlign: "center", fontSize: "18px", color: "#6c757d" },
  policiesContainer: { display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" },
  policyCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    border: "2px solid #ccc",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "280px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
};

export default ViewPolicies;
