import React from "react";

const Dashboard = ({ user }) => {
  return (
    <div data-testid="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome, {user ? user.name : "Guest"}!</p>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>24</p>
        </div>
        <div className="stat-card">
          <h3>Revenue</h3>
          <p>$1,200</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
