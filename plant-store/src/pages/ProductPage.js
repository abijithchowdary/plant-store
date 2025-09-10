import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../slices/cartSlice";

const plants = [
  { id: 1, name: "Aloe Vera", price: 10, category: "Succulents" },
  { id: 2, name: "Snake Plant", price: 15, category: "Succulents" },
  { id: 3, name: "Fiddle Leaf Fig", price: 25, category: "Indoor" },
  { id: 4, name: "Peace Lily", price: 20, category: "Indoor" },
  { id: 5, name: "Rose", price: 18, category: "Flowering" },
  { id: 6, name: "Tulip", price: 12, category: "Flowering" },
];

function ProductPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Our Plants</h2>
      {["Succulents", "Indoor", "Flowering"].map((category) => (
        <div key={category}>
          <h3>{category}</h3>
          <div style={{ display: "flex", gap: "1rem" }}>
            {plants
              .filter((p) => p.category === category)
              .map((plant) => {
                const inCart = cartItems.some((item) => item.id === plant.id);
                return (
                  <div key={plant.id} style={{ border: "1px solid #ccc", padding: "1rem" }}>
                    <p>{plant.name}</p>
                    <p>${plant.price}</p>
                    <button onClick={() => dispatch(addToCart(plant))} disabled={inCart}>
                      {inCart ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductPage;
