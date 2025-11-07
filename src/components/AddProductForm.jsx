import React, { useState } from "react";

export default function AddProductForm({ addProduct }) {
  const [form, setForm] = useState({
    image: "",
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) {
      alert("Please fill all required fields!");
      return;
    }
    addProduct({
      ...form,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity || 1),
    });
    setForm({
      image: "",
      name: "",
      category: "",
      price: "",
      quantity: "",
      description: "",
    });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add New Ice Cream</h2>
      <input
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
      />
      <input
        name="name"
        placeholder="Product Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      />
      <input
        name="price"
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={handleChange}
      />
      <input
        name="quantity"
        placeholder="Quantity"
        type="number"
        value={form.quantity}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      ></textarea>
      <button type="submit">Add Product</button>
    </form>
  );
}
