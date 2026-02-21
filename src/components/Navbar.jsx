import React from "react";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav data-testid="navbar">
      <h1>MyApp</h1>
      <div className="nav-links">
        <a href="/">Home</a>
        {user ? (
          <>
            <a href="/dashboard">Dashboard</a>
            <button onClick={onLogout} data-testid="logout-button">
              Logout
            </button>
          </>
        ) : (
          <a href="/login">Login</a>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
