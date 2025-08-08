// import React, { useEffect, useState } from "react";

// const ProductList = () => {
//   const [products, setProducts] = useState([]);
//   const [liked, setLiked] = useState({}); // productId: true/false

//   useEffect(() => {
//     fetch("https://dummyjson.com/products")
//       .then((res) => res.json())
//       .then((data) => setProducts(data.products))
//       .catch((err) => console.error("Error fetching products:", err));
//   }, []);

//   const toggleLike = (id) => {
//     setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexWrap: "wrap",
//         gap: "30px",
//         padding: "40px",
//         justifyContent: "center",
//         background: "#f8f9fa",
//         fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//       }}
//     >
//       {products.map((product) => (
//         <div
//           key={product.id}
//           style={{
//             position: "relative",
//             backgroundColor: "#ffffff",
//             borderRadius: "20px",
//             width: "280px",
//             padding: "20px",
//             boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
//             transition: "transform 0.3s ease, box-shadow 0.3s ease",
//             cursor: "pointer",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.transform = "translateY(-5px)";
//             e.currentTarget.style.boxShadow = "0 12px 35px rgba(0, 0, 0, 0.15)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.transform = "translateY(0)";
//             e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.1)";
//           }}
//         >
//           {/* Heart icon */}
//           <div
//             onClick={() => toggleLike(product.id)}
//             style={{
//               position: "absolute",
//               top: "15px",
//               right: "15px",
//               fontSize: "22px",
//               color: liked[product.id] ? "red" : "#ccc",
//               transition: "color 0.3s ease",
//               zIndex: 2,
//             }}
//           >
//             {liked[product.id] ? "❤️" : "🤍"}
//           </div>

//           <img
//             src={product.thumbnail}
//             alt={product.title}
//             style={{
//               width: "100%",
//               height: "200px",
//               objectFit: "cover",
//               borderRadius: "15px",
//               marginBottom: "15px",
//             }}
//           />
//           <h3 style={{ fontSize: "18px", marginBottom: "8px", color: "#333" }}>
//             {product.title}
//           </h3>
//           <p style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
//             {product.description.substring(0, 60)}...
//           </p>
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//             }}
//           >
//             <span style={{ fontWeight: "bold", color: "#28a745" }}>
//               ${product.price}
//             </span>
//             <span style={{ color: "#ffc107" }}>⭐ {product.rating}</span>
//           </div>
//           <button
//             style={{
//               marginTop: "15px",
//               width: "100%",
//               padding: "10px",
//               border: "none",
//               backgroundColor: "#007bff",
//               color: "#fff",
//               borderRadius: "10px",
//               fontWeight: "bold",
//               cursor: "pointer",
//               transition: "background-color 0.3s ease",
//             }}
//             onMouseEnter={(e) => {
//               e.target.style.backgroundColor = "#0056b3";
//             }}
//             onMouseLeave={(e) => {
//               e.target.style.backgroundColor = "#007bff";
//             }}
//           >
//             View Details
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ProductList;

import React, { useEffect, useState } from "react";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [liked, setLiked] = useState({});

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "30px",
        padding: "40px",
        justifyContent: "center",
        background: "#f8f9fa",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            position: "relative",
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            width: "280px",
            padding: "20px",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 12px 35px rgba(0, 0, 0, 0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.1)";
          }}
        >
          {/* Heart with animated pop effect */}
          <div
            onClick={() => toggleLike(product.id)}
            title={liked[product.id] ? "Unlike" : "Like"}
            style={{
              position: "absolute",
              top: "15px",
              right: "15px",
              fontSize: "26px",
              color: liked[product.id] ? "#e74c3c" : "#ccc",
              transition: "transform 0.2s ease, color 0.3s ease",
              transform: liked[product.id] ? "scale(1.2)" : "scale(1)",
              zIndex: 2,
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = liked[product.id]
                ? "scale(1.2)"
                : "scale(1)";
            }}
          >
            {liked[product.id] ? "❤️" : "🤍"}
          </div>

          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "15px",
              marginBottom: "15px",
            }}
          />
          <h3 style={{ fontSize: "18px", marginBottom: "8px", color: "#333" }}>
            {product.title}
          </h3>
          <p style={{ fontSize: "14px", color: "#666", marginBottom: "10px" }}>
            {product.description.substring(0, 60)}...
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontWeight: "bold", color: "#28a745" }}>
              ${product.price}
            </span>
            <span style={{ color: "#ffc107" }}>⭐ {product.rating}</span>
          </div>

          <button
            style={{
              marginTop: "15px",
              width: "100%",
              padding: "10px",
              border: "none",
              backgroundColor: "#007bff",
              color: "#fff",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#0056b3";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#007bff";
            }}
          >
            View Details
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
