import React from "react";

export default function ProductItem({ product, updateQuantity }) {
  const lowStock = product.quantity < 5 ? "low-stock" : "";

  return (
    <div className={`card ${lowStock}`}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p><b>Category:</b> {product.category}</p>
      <p><b>Price:</b> ₱{product.price}</p>
      <p><b>Quantity:</b> {product.quantity}</p>
      <p><b>Subtotal:</b> ₱{product.subtotal}</p>
      <p>{product.description}</p>
      <div className="btn-group">
        <button onClick={() => updateQuantity(product.id, -1)}>-</button>
        <button onClick={() => updateQuantity(product.id, 1)}>+</button>
      </div>
    </div>
  );
}