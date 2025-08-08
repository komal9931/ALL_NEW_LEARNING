import React, { useEffect, useState } from "react";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:8888/");
        const result = await response.json();
        setProducts(result.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const getOfferPrice = (price) => {
    return (price - price * 0.2).toFixed(2);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center text-primary fw-bold">🛍️ Our Products</h2>
      <div className="row g-4">
        {products.map((product) => (
          <div className="col-md-4" key={product._id}>
            <div className="card shadow-sm border-0 h-100 position-relative">
              {/* Top-right icons */}
              <div
                className="position-absolute"
                style={{
                  // border: "1px solid red",
                  display: "flex",
                  justifyContent: "flex-end",
                  top: "10px",
                  right: "10px",
                  gap: "8px",
                  zIndex: 10,
                }}
              >
                <button className="btn  btn-sm btn-outline-primary rounded-circle">
                  <i className="bi bi-pencil-square"></i>
                </button>
                <button className="btn btn-sm btn-outline-danger rounded-circle">
                  <i className="bi bi-trash-fill"></i>
                </button>
              </div>

              <img
                src={product.image}
                alt={product.title}
                className="card-img-top rounded-top"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-primary fw-bold">
                  {product.title}
                </h5>
                <p
                  className="card-text text-muted"
                  style={{ fontSize: "0.9rem" }}
                >
                  {product.description}
                </p>
                <div className="mt-auto">
                  <p className="card-text mb-1">
                    <span className="text-muted text-decoration-line-through">
                      ₹{product.price}
                    </span>{" "}
                    <span className="text-success fw-bold ms-2">
                      ₹{getOfferPrice(product.price)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
