import React, { useState } from "react";
import { useSelector } from "react-redux";
import Header from "./components/Header";
import LandingPage from "./pages/LandingPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";

function App() {
  const [page, setPage] = useState("landing");
  const cartCount = useSelector((state) => state.cart.totalItems);

  return (
    <div>
      <Header cartCount={cartCount} setPage={setPage} />
      {page === "landing" && <LandingPage setPage={setPage} />}
      {page === "products" && <ProductPage />}
      {page === "cart" && <CartPage setPage={setPage} />}
    </div>
  );
}

export default App;
