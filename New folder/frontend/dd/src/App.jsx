import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Registeration from "./Registeration";
import Login from "./Login";
import Admini from "./Admini";
import User from "./User";

const App = () => {
  return (
    <Router>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/register" style={{ marginRight: "10px" }}>
          Register
        </Link>
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Registeration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<Admini />} />
        <Route path="/user-dashboard" element={<User />} />
      </Routes>
    </Router>
  );
};

export default App;
