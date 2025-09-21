import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./dashboard";
import Transactions from "./transactions";
import Reports from "./reports";
import Settings from "./settings";

function App() {
  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div style={{ width: "220px", background: "#222", color: "white", minHeight: "100vh", padding: "20px" }}>
        <h2>💰 Finance</h2>
        <nav>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/">Dashboard</Link></li>
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/transactions">Transactions</Link></li>
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/reports">Reports</Link></li>
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/settings">Settings</Link></li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
