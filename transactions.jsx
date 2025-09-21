import React from "react";

function Transactions() {
  const containerStyle = {
    padding: "20px",
  };

  const headingStyle = {
    color: "white",
  };

  const tableContainer = {
    background: "#222", // Dark container
    padding: "20px",
    borderRadius: "12px",
    marginTop: "20px",
    overflowX: "auto",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
  };

  const thStyle = {
    borderBottom: "1px solid #555",
    padding: "12px",
    textAlign: "left",
    color: "white",
    fontWeight: "bold",
  };

  const tdStyle = {
    borderBottom: "1px solid #555",
    padding: "12px",
    color: "white",
  };

  const incomeStyle = {
    color: "#4caf50", // Green for income
    fontWeight: "bold",
  };

  const expenseStyle = {
    color: "#f44336", // Red for expense
    fontWeight: "bold",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>💳 Transactions</h1>
      <p style={{ color: "#ccc" }}>View all your income and expense transactions below.</p>

      <div style={tableContainer}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Amount</th>
              <th style={thStyle}>Type</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>2025-09-18</td>
              <td style={tdStyle}>Salary</td>
              <td style={{ ...tdStyle, ...incomeStyle }}>₹ 3,000</td>
              <td style={tdStyle}>Income</td>
            </tr>
            <tr>
              <td style={tdStyle}>2025-09-17</td>
              <td style={tdStyle}>Groceries</td>
              <td style={{ ...tdStyle, ...expenseStyle }}>₹ 200</td>
              <td style={tdStyle}>Expense</td>
            </tr>
            <tr>
              <td style={tdStyle}>2025-09-16</td>
              <td style={tdStyle}>Freelance</td>
              <td style={{ ...tdStyle, ...incomeStyle }}>₹ 1,500</td>
              <td style={tdStyle}>Income</td>
            </tr>
            <tr>
              <td style={tdStyle}>2025-09-15</td>
              <td style={tdStyle}>Electricity Bill</td>
              <td style={{ ...tdStyle, ...expenseStyle }}>₹ 300</td>
              <td style={tdStyle}>Expense</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transactions;
