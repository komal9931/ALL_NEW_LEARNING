import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Viewsproduct = () => {
  const [products, setProducts] = useState([]);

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

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Products</h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              width: "300px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              textAlign: "center",
            }}
          >
            <img
              src={product.productImage}
              alt={product.productName}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
            <h3 style={{ margin: "15px 0" }}>{product.productName}</h3>
            <p>{product.productDescription}</p>
            <h4 style={{ color: "#007bff" }}>${product.productPrice}</h4>
            <button className="btn  btn-success">Buy now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Viewsproduct;
