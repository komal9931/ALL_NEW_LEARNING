import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for routing

const Adminlist = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate(); // To navigate to AddProduct

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://127.1.0.1:7000/");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data); // Store the fetched data in state
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Handle Delete
  const handleDelete = async (id) => {
    try {
      const response = await fetch("http://127.1.0.1:7000/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      // Update the products state after deletion
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product._id !== id)
      );
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  // Handle Update
  const handleUpdate = (product) => {
    // Navigate to AddProduct with product data as state
    navigate("/admin/addproduct", { state: { product } });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#343a40", fontFamily: "Arial, sans-serif" }}>Products</h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
          justifyContent: "center",
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              width: "300px",
              border: "1px solid #ddd",
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 8px 15px rgba(0, 0, 0, 0.2)",
              textAlign: "center",
              background: "#f9f9f9",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 12px 20px rgba(0, 0, 0, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 8px 15px rgba(0, 0, 0, 0.2)";
            }}
          >
            <img
              src={product.productImage}
              alt={product.productName}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px 10px 0 0",
                marginBottom: "15px",
              }}
            />
            <h3 style={{ margin: "10px 0", color: "#333", fontFamily: "Arial, sans-serif" }}>{product.productName}</h3>
            <p style={{ fontSize: "14px", color: "#666" }}>{product.productDescription}</p>
            <h4 style={{ color: "#007bff", margin: "10px 0", fontWeight: "bold" }}>${product.productPrice}</h4>
            <div>
              <button
                className="btn btn-success"
                style={{ margin: "5px", padding: "10px 15px" }}
                onClick={() => handleUpdate(product)} // Redirect for update
              >
                Update
              </button>
              <button
                className="btn btn-danger"
                style={{ margin: "5px", padding: "10px 15px" }}
                onClick={() => handleDelete(product._id)} // Delete product
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
};

export default Adminlist;
