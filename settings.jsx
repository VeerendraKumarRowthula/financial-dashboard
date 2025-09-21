// src/settings.jsx
import React from "react";

function Settings() {
  const containerStyle = {
    padding: "20px",
    background: "#f5f5f5",
    borderRadius: "10px",
    maxWidth: "500px",
  };

  const inputStyle = {
    padding: "8px",
    marginLeft: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  const selectStyle = {
    ...inputStyle,
    width: "150px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    marginTop: "20px",
    border: "none",
    borderRadius: "5px",
    background: "#2196f3",
    color: "white",
    cursor: "pointer",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "10px",
    color: "#333",
  };

  const titleStyle = {
    color: "#333",
    marginBottom: "10px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>⚙️ Settings</h1>
      <p>Update your account preferences and financial settings.</p>
      <div style={{ marginTop: "20px" }}>
        <label style={labelStyle}>
          Notification Email:
          <input type="email" placeholder="Enter your email" style={inputStyle} />
        </label>
        <label style={labelStyle}>
          Currency:
          <select style={selectStyle}>
            <option value="USD">USD</option>
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
          </select>
        </label>
        <button style={buttonStyle}>Save Settings</button>
      </div>
    </div>
  );
}

export default Settings;
