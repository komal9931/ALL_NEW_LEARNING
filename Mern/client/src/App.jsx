import "./App.css";
import AddProduct from "./componets/AddProduct";
import Adminlist from "./componets/Adminlist";
import Cart from "./componets/Cart";
import Header from "./componets/Header";
import Viewsproduct from "./componets/Viewsproduct";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      {/* <AddProduct /> */}
      {/* <Viewsproduct /> */}
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Viewsproduct />}></Route>
          <Route path="/admin/addproduct" element={<AddProduct />}></Route>
          <Route path="/admin/adminlist" element={<Adminlist />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
          {/* <Route path="/admin/adminlist" element={<Adminlist />} />
          <Route path="/addProduct" element={<AddProduct />} /> */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
