// import "./App.css";
import Header from "./common/Header";
// import AddProduct from "./components/AddProduct";
// import Home from "./components/Home";

// function App() {
//   return (
//     <>
//       <Header />
//       {/* <AddProduct /> */}
//       <Home />
//     </>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import AddProduct from "./components/AddProduct";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/admin" element={<Admin />} /> */}
        <Route path="/admin/add-product" element={<AddProduct />} />
      </Routes>
    </Router>
  );
}

export default App;
