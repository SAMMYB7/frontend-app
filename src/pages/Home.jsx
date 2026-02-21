import React from "react";
import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";

const Home = () => {
  return (
    <div data-testid="home-page">
      <Navbar user={null} onLogout={() => {}} />
      <main>
        <h1>Welcome to MyApp</h1>
        <p>Your one-stop platform for managing payments.</p>
        <Dashboard user={null} />
      </main>
    </div>
  );
};

export default Home;
