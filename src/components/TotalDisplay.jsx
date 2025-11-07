import React from "react";

export default function TotalDisplay({ total }) {
  return (
    <div className="total-display">
      <h2>Total Value of All Products: ₱{total}</h2>
    </div>
  );
}