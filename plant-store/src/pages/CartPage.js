import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increase, decrease, deleteItem } from "../slices/cartSlice";

function CartPage({ setPage }) {
  const { items, totalItems, totalCost } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Shopping Cart</h2>
      <p>Total Items: {totalItems}</p>
      <p>Total Cost: ${totalCost}</p>
      {items.map((item) => (
        <div key={item.id} style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem" }}>
          <p>{item.name} - ${item.price} x {item.quantity}</p>
          <button onClick={() => dispatch(increase(item.id))}>+</button>
          <button onClick={() => dispatch(decrease(item.id))}>-</button>
          <button onClick={() => dispatch(deleteItem(item.id))}>Delete</button>
        </div>
      ))}
      <button onClick={() => alert("Checkout Coming Soon!")}>Checkout</button>
      <button onClick={() => setPage("products")}>Continue Shopping</button>
    </div>
  );
}

export default CartPage;
