// src/reports.jsx
import React from "react";

function Reports() {
  const containerStyle = {
    padding: "20px",
    background: "#f5f5f5",
    borderRadius: "10px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    marginRight: "10px",
    border: "none",
    borderRadius: "5px",
    background: "#4caf50",
    color: "white",
    cursor: "pointer",
  };

  const titleStyle = {
    color: "#333",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>📊 Reports</h1>
      <p>Generate and view reports for your financial data.</p>
      <div style={{ marginTop: "20px" }}>
        <button style={buttonStyle}>Monthly Report</button>
        <button style={buttonStyle}>Annual Report</button>
      </div>
    </div>
  );
}

export default Reports;
