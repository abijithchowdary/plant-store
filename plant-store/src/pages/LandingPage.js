import React from "react";

function LandingPage({ setPage }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Welcome to the Plant Store 🌿</h1>
      <p>Your one-stop shop for beautiful houseplants.</p>
      <button onClick={() => setPage("products")}>Get Started</button>
    </div>
  );
}

export default LandingPage;
