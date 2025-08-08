import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, NavLink } from "react-router-dom";

const AddProduct = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productName: "",
    productImage: "",
    productDescription: "",
    productPrice: "",
  });

  // Pre-fill form data if updating
  useEffect(() => {
    if (location.state?.product) {
      setFormData(location.state.product);
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: files ? files[0] : value,
    }));
  };

  // const handleSubmit = async (event) => {
  //   event.preventDefault();

  //   try {
  //     const method = location.state?.product ? "PATCH" : "POST";
  //     const response = await fetch("http://127.1.0.1:7000/", {
  //       method,
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     if (!response.ok) {
  //       throw new Error("Failed to save product");
  //     }

  //     alert(
  //       location.state?.product
  //         ? "Product updated successfully"
  //         : "Product added successfully"
  //     );

  //     navigate("/admin/adminlist"); // Redirect back to Adminlist
  //   } catch (error) {
  //     console.error("Error saving product:", error);
  //   }
  // };
  
  console.log("Form Data to Submit:", formData);
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Ensure `id` is included when updating
    const dataToSubmit = location.state?.product
      ? { ...formData, id: location.state.product._id }
      : formData;

    try {
      const method = location.state?.product ? "PATCH" : "POST";
      const response = await fetch("http://127.1.0.1:7000/", {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify(formData),
        body: JSON.stringify(dataToSubmit),
      });

      console.log("API Response Status:", response.status, response.statusText);

      if (!response.ok) {
        const errorResponse = await response.json();
        console.error("API Error Response:", errorResponse);
        throw new Error("Failed to save product");
      }

      alert(
        location.state?.product
          ? "Product updated successfully"
          : "Product added successfully"
      );

      navigate("/admin/adminlist"); // Redirect back to Adminlist
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  return (
    <>
      <form
        style={{
          width: "28rem",
          margin: "0 auto",
          padding: "20px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          borderRadius: "10px",
          backgroundColor: "#fff",
        }}
        onSubmit={handleSubmit}
      >
        <h2 className="text-center mb-4" style={{ color: "#333" }}>
          {location.state?.product ? "Update Product" : "Add Product"}
        </h2>

        {/* Product Name */}
        <div data-mdb-input-init className="form-outline mb-4">
          <input
            type="text"
            id="productName"
            className="form-control"
            placeholder="Enter product name"
            style={{ padding: "10px", fontSize: "16px" }}
            value={formData.productName}
            onChange={handleChange}
          />
          <label
            className="form-label"
            htmlFor="productName"
            style={{ color: "#666" }}
          >
            Product Name
          </label>
        </div>

        {/* Product Image */}
        <div data-mdb-input-init className="form-outline mb-4">
          <input
            type="url"
            id="productImage"
            className="form-control"
            style={{ padding: "10px", fontSize: "16px" }}
            value={formData.productImage}
            onChange={handleChange}
          />
          <label
            className="form-label"
            htmlFor="productImage"
            style={{ color: "#666" }}
          >
            Product Image
          </label>
        </div>

        {/* Product Description */}
        <div data-mdb-input-init className="form-outline mb-4">
          <textarea
            className="form-control"
            id="productDescription"
            rows="4"
            placeholder="Enter product description"
            style={{ padding: "10px", fontSize: "16px" }}
            value={formData.productDescription}
            onChange={handleChange}
          ></textarea>
          <label
            className="form-label"
            htmlFor="productDescription"
            style={{ color: "#666" }}
          >
            Description
          </label>
        </div>

        {/* Product Price */}
        <div data-mdb-input-init className="form-outline mb-4">
          <input
            type="number"
            id="productPrice"
            className="form-control"
            placeholder="Enter product price"
            style={{ padding: "10px", fontSize: "16px" }}
            value={formData.productPrice}
            onChange={handleChange}
          />
          <label
            className="form-label"
            htmlFor="productPrice"
            style={{ color: "#666" }}
          >
            Price
          </label>
        </div>

        {/* Submit Button */}
        {/* <NavLink to="/admin/adminlist"> */}
        <button
          data-mdb-ripple-init
          type="submit"
          className="btn btn-primary btn-block mb-4"
          style={{
            padding: "10px",
            fontSize: "16px",
            backgroundColor: "#007bff",
            border: "none",
            borderRadius: "5px",
          }}
        >
          {location.state?.product ? "Update Product" : "Add Product"}
        </button>
        {/* </NavLink> */}

        {/* Back Button */}
        {location.state?.product && (
          <button
            type="button"
            onClick={() => navigate("/admin/adminlist")}
            className="btn btn-secondary btn-block"
            style={{
              padding: "10px",
              fontSize: "16px",
              border: "none",
              borderRadius: "5px",
              // marginTop: "10px",
            }}
          >
            Back
          </button>
        )}
      </form>
    </>
  );
};

export default AddProduct;
