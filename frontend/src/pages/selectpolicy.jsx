// SelectPolicy.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SelectPolicy = () => {
  const [policies, setPolicies] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [subscribedPolicyId, setSubscribedPolicyId] = useState(null);

  const navigate = useNavigate();
  const accessToken = localStorage.getItem("access_token");

  // Fetch all available policies
  const fetchPolicies = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/policy/auto-policies/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setPolicies(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch policies");
    }
  };

  // Fetch user's currently subscribed policy
  const fetchSubscribedPolicy = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/policy/customer-policies/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.data.length > 0) {
        setSubscribedPolicyId(res.data[0].policy.id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPolicies();
    fetchSubscribedPolicy();
  }, []);

  // Select a policy
  const selectPolicy = async (policyId) => {
    try {
      // If user already has a policy, replace it
      if (subscribedPolicyId) {
        const res = await axios.get("http://127.0.0.1:8000/policy/customer-policies/", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const currentPolicy = res.data.find((p) => p.policy.id === subscribedPolicyId);
        if (currentPolicy) {
          await axios.delete(
            `http://127.0.0.1:8000/policy/customer-policies/${currentPolicy.id}/`,
            { headers: { Authorization: `Bearer ${accessToken}` } }
          );
        }
      }

      // Subscribe to new policy
      await axios.post(
        "http://127.0.0.1:8000/policy/customer-policies/",
        { policy: policyId },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      setSubscribedPolicyId(policyId);
      alert("Policy selected successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to select policy or you have already selected this policy");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Select a Policy</h1>

      <div style={styles.policyContainer}>
        {policies.map((policy) => (
          <div key={policy.id} style={styles.policyCard}>
            <h3>{policy.name}</h3>
            <p><strong>Type:</strong> {policy.policy_type}</p>
            <p><strong>Base Premium:</strong> ${policy.base_premium}</p>

            <button
              style={subscribedPolicyId === policy.id ? styles.selectedBtn : styles.selectBtn}
              onClick={() => selectPolicy(policy.id)}
            >
              {subscribedPolicyId === policy.id ? "Selected" : "Select"}
            </button>
          </div>
        ))}
      </div>

      <button style={styles.backBtn} onClick={() => navigate("/customer-dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    background: "linear-gradient(to right, #f0f4f8, #d9eaf7)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: { textAlign: "center", fontSize: "36px", marginBottom: "40px", color: "#333" },
  policyContainer: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "30px" },
  policyCard: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    width: "250px",
    textAlign: "center",
  },
  selectBtn: {
    marginTop: "20px",
    padding: "12px 20px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)",
    color: "#fff",
  },
  selectedBtn: {
    marginTop: "20px",
    padding: "12px 20px",
    fontSize: "16px",
    borderRadius: "10px",
    border: "none",
    cursor: "not-allowed",
    background: "#6c757d",
    color: "#fff",
  },
  backBtn: {
    display: "block",
    margin: "40px auto 0",
    padding: "15px 30px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#007bff",
    color: "#fff",
  },
};

export default SelectPolicy;
