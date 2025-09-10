import React from "react";

function Header({ cartCount, setPage }) {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: "1rem", background: "#d9f99d" }}>
      <h2 onClick={() => setPage("landing")} style={{ cursor: "pointer" }}>🌱 Plant Store</h2>
      <nav>
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("cart")}>Cart ({cartCount})</button>
      </nav>
    </header>
  );
}

export default Header;
