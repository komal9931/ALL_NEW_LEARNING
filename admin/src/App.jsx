// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import Header from "./components/Header";
// // import Sidebar from "./components/Sidebar";
// // import Admin from "./subcomp/Admin";
// // import ProductList from "./subcomp/ProductList";
// // import Product from "./Product";
// // import "./App.css";
// // import Signup from "./auth/Signup";

// // const App = () => {
// //   return (
// //     // <Product />
// //     <Signup />
// //     // <Router>
// //     //   <div className="app-container">
// //     //     <Header />
// //     //     <div className="main-content">
// //     //       <Sidebar />
// //     //       <div className="content">
// //     //         <Routes>
// //     //           <Route path="/admin" element={<Admin />} />
// //     //           <Route path="/product-list" element={<ProductList />} />
// //     //           <Route path="/settings" element={<div>Settings Page</div>} />
// //     //         </Routes>
// //     //       </div>
// //     //     </div>
// //     //   </div>
// //     // </Router>
// //   );
// // };

// // export default App;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Sidebar from "./components/Sidebar";
// import Admin from "./subcomp/Admin";
// import ProductList from "./subcomp/ProductList";
// import Product from "./Product";
// import Signup from "./auth/Signup";
// import "./App.css";

// const App = () => {
//   return (
//     <Router>
//       <div className="app-container">
//         <Header />
//         <div className="main-content">
//           <Sidebar />
//           <div className="content">
//             <Routes>
//               <Route path="/" element={<Signup />} />
//               <Route path="/admin" element={<Admin />} />
//               <Route path="/product-list" element={<ProductList />} />
//               <Route path="/settings" element={<div>Settings Page</div>} />
//               <Route path="/product" element={<Product />} />
//             </Routes>
//           </div>
//         </div>
//       </div>
//     </Router>
//   );
// };

// export default App;
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Admin from "./subcomp/Admin";
import ProductList from "./subcomp/ProductList";
import Product from "./Product";
import Signup from "./auth/Signup";
import "./App.css";

const App = () => {
  const [isSignedUp, setIsSignedUp] = useState(false); // To manage signup status

  return (
    <Router>
      <div className="app-container">
        <Header />
        <div className="main-content">
          <Sidebar />
          <div className="content">
            <Routes>
              <Route
                path="/signup"
                element={<Signup onSignupSuccess={() => setIsSignedUp(true)} />}
              />
              <Route
                path="/admin"
                element={
                  isSignedUp ? <Admin /> : <Navigate to="/signup" replace />
                }
              />
              <Route path="/product-list" element={<ProductList />} />
              <Route path="/settings" element={<div>Settings Page</div>} />
              <Route path="/product" element={<Product />} />
              <Route path="/" element={<Navigate to="/signup" replace />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;
