import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const data = [
  { month: "Jan", revenue: 4000, expenses: 2400 },
  { month: "Feb", revenue: 3000, expenses: 1398 },
  { month: "Mar", revenue: 2000, expenses: 9800 },
  { month: "Apr", revenue: 2780, expenses: 3908 },
  { month: "May", revenue: 1890, expenses: 4800 },
  { month: "Jun", revenue: 2390, expenses: 3800 },
  { month: "Jul", revenue: 3490, expenses: 4300 },
];

function Dashboard() {
  const cardStyle = {
    background: "#333", // Dark background
    color: "white",     // White text
    padding: "20px",
    borderRadius: "12px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "space-around",
    margin: "20px 0",
    flexWrap: "wrap",
    gap: "20px",
  };

  const chartContainer = {
    textAlign: "center",
    background: "#222",
    padding: "20px",
    borderRadius: "12px",
    color: "white",
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "white" }}>📊 Dashboard</h1>

      {/* Summary Cards */}
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h3>Total Revenue</h3>
          <p style={{ fontSize: "20px", color: "#4caf50" }}>₹ 20,000</p>
        </div>
        <div style={cardStyle}>
          <h3>Total Expenses</h3>
          <p style={{ fontSize: "20px", color: "#f44336" }}>₹ 12,000</p>
        </div>
        <div style={cardStyle}>
          <h3>Net Profit</h3>
          <p style={{ fontSize: "20px", color: "#2196f3" }}>₹ 8,000</p>
        </div>
      </div>

      {/* Chart */}
      <div style={chartContainer}>
        <h2 style={{ color: "white" }}>Revenue vs Expenses</h2>
        <LineChart width={700} height={400} data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#555" />
          <XAxis dataKey="month" stroke="white" />
          <YAxis stroke="white" />
          <Tooltip contentStyle={{ backgroundColor: "#333", border: "none", color: "white" }} />
          <Legend wrapperStyle={{ color: "white" }} />
          <Line type="monotone" dataKey="revenue" stroke="#4caf50" />
          <Line type="monotone" dataKey="expenses" stroke="#f44336" />
        </LineChart>
      </div>
    </div>
  );
}

export default Dashboard;
