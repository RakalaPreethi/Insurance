import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 
import { Navigate } from "react-router-dom";

const AdminDashboard = () => {
  
 
  const [policies, setPolicies] = useState([]);
  const [name, setName] = useState("");
  const [policyType, setPolicyType] = useState("basic");
  const [description, setDescription] = useState("");
  const [basePremium, setBasePremium] = useState("");
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editFields, setEditFields] = useState({ name: "", policy_type: "", description: "", base_premium: "" });

   const accessToken = localStorage.getItem("access_token");
  const isAdmin = localStorage.getItem("is_admin");

  if (!accessToken || !isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }
  
  const navigate = useNavigate(); // <- navigate for logout

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("is_admin");
    navigate("/"); // redirect to login
  };

  // Fetch policies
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

  useEffect(() => { fetchPolicies(); }, []);

  // Create, delete, edit functions remain the same
  const createPolicy = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/policy/auto-policies/",
        { name, policy_type: policyType, description, base_premium: basePremium },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setPolicies([...policies, res.data]);
      setName(""); setDescription(""); setBasePremium("");
    } catch (err) {
      console.error(err);
      alert("Failed to create policy");
    }
  };

  const deletePolicy = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/policy/auto-policies/${id}/`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setPolicies(policies.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete policy");
    }
  };

  const startEdit = (policy) => {
    setEditMode(true);
    setSelectedPolicy(policy);
    setEditFields({
      name: policy.name,
      policy_type: policy.policy_type,
      description: policy.description,
      base_premium: policy.base_premium
    });
  };

  const cancelEdit = () => {
    setEditMode(false);
    setSelectedPolicy(null);
    setEditFields({ name: "", policy_type: "", description: "", base_premium: "" });
  };

  const saveEdit = async () => {
    try {
      const res = await axios.put(
        `http://127.0.0.1:8000/policy/auto-policies/${selectedPolicy.id}/`,
        editFields,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setPolicies(policies.map(p => p.id === selectedPolicy.id ? res.data : p));
      cancelEdit();
    } catch (err) {
      console.error(err);
      alert("Failed to update policy");
    }
  };

  return (
    <div style={styles.container}>
      {/* Header with Logout */}
      <div style={styles.header}>
        <h1 style={styles.heading}>Admin Dashboard</h1>
        <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </div>

      <div style={styles.flexContainer}>
        {/* Create New Policy Card */}
        <div style={styles.card}>
          <h2>Create New Policy</h2>
          <form onSubmit={createPolicy} style={styles.form}>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <select value={policyType} onChange={(e) => setPolicyType(e.target.value)}>
              <option value="basic">Basic</option>
              <option value="standard">Standard</option>
              <option value="premium">Premium</option>
            </select>
            <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
            <input type="number" placeholder="Base Premium" value={basePremium} onChange={(e) => setBasePremium(e.target.value)} required />
            <button type="submit" style={styles.createBtn}>Create</button>
          </form>
        </div>

        {/* Policies List */}
        <div style={styles.policiesContainer}>
          <h2>Policies</h2>
          {policies.map(policy => (
            <div key={policy.id} style={styles.policyCard}>
              <h3>{policy.name}</h3>
              <p>Type: {policy.policy_type}</p>
              <p>Base Premium: ${policy.base_premium}</p>
              <div style={styles.policyButtons}>
                <button onClick={() => setSelectedPolicy(policy)} style={styles.viewBtn}>View</button>
                <button onClick={() => startEdit(policy)} style={styles.editBtn}>Edit</button>
                <button onClick={() => deletePolicy(policy.id)} style={styles.deleteBtn}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View/Edit Modal */}
      {selectedPolicy && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            {editMode ? (
              <>
                <h2>Edit Policy</h2>
                <input type="text" value={editFields.name} onChange={e => setEditFields({ ...editFields, name: e.target.value })} />
                <select value={editFields.policy_type} onChange={e => setEditFields({ ...editFields, policy_type: e.target.value })}>
                  <option value="basic">Basic</option>
                  <option value="standard">Standard</option>
                  <option value="premium">Premium</option>
                </select>
                <input type="text" value={editFields.description} onChange={e => setEditFields({ ...editFields, description: e.target.value })} />
                <input type="number" value={editFields.base_premium} onChange={e => setEditFields({ ...editFields, base_premium: e.target.value })} />
                <div style={styles.modalBtns}>
                  <button onClick={saveEdit} style={styles.saveBtn}>Save</button>
                  <button onClick={cancelEdit} style={styles.cancelBtn}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <h2>{selectedPolicy.name}</h2>
                <p>Type: {selectedPolicy.policy_type}</p>
                <p>Description: {selectedPolicy.description}</p>
                <p>Base Premium: ${selectedPolicy.base_premium}</p>
                <button onClick={() => setSelectedPolicy(null)} style={styles.cancelBtn}>Close</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: "20px", fontFamily: "Arial, sans-serif" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" },
  heading: { fontSize: "36px" },
  logoutBtn: { padding: "10px 20px", backgroundColor: "#dc3545", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" },
  flexContainer: { display: "flex", gap: "30px", flexWrap: "wrap" },
  card: { flex: "1 1 300px", padding: "20px", backgroundColor: "#f8f9fa", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  createBtn: { padding: "10px", backgroundColor: "#28a745", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" },
  policiesContainer: { flex: "2 1 500px" },
  policyCard: { padding: "15px", marginBottom: "15px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" },
  policyButtons: { display: "flex", gap: "10px", marginTop: "10px" },
  viewBtn: { backgroundColor: "#007bff", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "5px", cursor: "pointer" },
  editBtn: { backgroundColor: "#ffc107", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "5px", cursor: "pointer" },
  deleteBtn: { backgroundColor: "#dc3545", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "5px", cursor: "pointer" },
  modal: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" },
  modalContent: { backgroundColor: "#fff", padding: "20px", borderRadius: "8px", minWidth: "300px", maxWidth: "500px" },
  modalBtns: { display: "flex", gap: "10px", marginTop: "10px" },
  saveBtn: { backgroundColor: "#007bff", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "5px", cursor: "pointer" },
  cancelBtn: { backgroundColor: "#6c757d", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "5px", cursor: "pointer" }
};

export default AdminDashboard;
