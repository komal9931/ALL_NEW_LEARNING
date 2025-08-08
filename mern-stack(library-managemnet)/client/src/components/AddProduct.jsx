import React, { useState } from "react";
// import axios from "axios";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    author: "",
    description: "",
    image: "",
    price: "",
    quantity: "",
    category: "",
    avaliability: "true",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.image) {
        formData.image =
          "https://images.unsplash.com/photo-1524758631624-e2822fa5c4ec?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80";
      }

      //   const response = await axios.post("http://localhost:5000/add-book", {
      //     ...formData,
      //     avaliability: formData.avaliability === "true",
      //     price: parseFloat(formData.price),
      //     quantity: parseInt(formData.quantity),
      //   });

      //   console.log("Book added:", response.data);
      console.log(formData);
      alert("Book added successfully!");

      setFormData({
        name: "",
        author: "",
        description: "",
        image: "",
        price: "",
        quantity: "",
        category: "",
        avaliability: "true",
      });
    } catch (error) {
      console.error("Error adding book:", error);
      alert("Failed to add book. Check console for details.");
    }
  };

  return (
    <div className="form-container">
      <h2>📚 Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <label>Book Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter book name"
        />

        <label>Author:</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          required
          placeholder="Enter author name"
        />

        <label>Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="4"
          placeholder="Enter book description"
        ></textarea>

        <label>Image URL:</label>
        <input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="leave blank for default image"
        />

        <label>Price (₹):</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          placeholder="Enter price"
        />

        <label>Quantity:</label>
        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
          min="0"
          step="1"
          placeholder="Enter quantity"
        />

        <label>Category:</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          placeholder="Enter category"
        />

        <label>Availability:</label>
        <select
          name="avaliability"
          value={formData.avaliability}
          onChange={handleChange}
          required
        >
          <option value="true">Available</option>
          <option value="false">Not Available</option>
        </select>

        <button type="submit">➕ Add Book</button>
      </form>
    </div>
  );
};

export default AddProduct;
