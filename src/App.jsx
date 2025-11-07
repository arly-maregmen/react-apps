import React, { useState } from "react";
import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";
import TotalDisplay from "./components/TotalDisplay";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      image: "https://www.foodandwine.com/thmb/tOseDGpsNj6yUDnb1HQPPVJQ8yc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Salted-Chocolate-Sundae-XL-RECIPE0823-9f70ed1a63414093a8ad8deb77c5b92b.jpg",
      name: "Chocolate Sundae",
      category: "Sundae",
      price: 120,
      quantity: 3,
      description: "Rich chocolate ice cream with fudge and nuts",
    },
    {
      id: 2,
      image: "https://img.freepik.com/premium-photo/vanilla-chocolate-soft-ice-cream-waffled-cone_70216-745.jpg?w=2000",
      name: "Vanilla Cone",
      category: "Cone",
      price: 60,
      quantity: 6,
      description: "Classic vanilla flavor in a crispy cone",
    },
    {
      id: 3,
      image: "https://thumbs.dreamstime.com/z/strawberry-ice-cream-scoop-fresh-strawberries-icecream-rustic-background-176599015.jpg",
      name: "Strawberry Scoop",
      category: "Cup",
      price: 90,
      quantity: 2,
      description: "Fresh strawberry flavor with a creamy texture",
    },
  ]);

  
  const productsWithSubtotal = products.map((p) => ({
    ...p,
    subtotal: p.price * p.quantity,
  }));

  const total = productsWithSubtotal.reduce((sum, p) => sum + p.subtotal, 0);

  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
  };

  const updateQuantity = (id, change) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(p.quantity + change, 0) } : p
      )
    );
  };

  return (
    <div className="container">
      <h1>🍦 Ice Cream Product Management</h1>
      <AddProductForm addProduct={addProduct} />
      <ProductList products={productsWithSubtotal} updateQuantity={updateQuantity} />
      <TotalDisplay total={total} />
    </div>
  );
}