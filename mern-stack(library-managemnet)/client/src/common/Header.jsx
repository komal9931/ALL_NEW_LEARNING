import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  // Check if current path contains 'admin'
  // const isAdminRoute = location.pathname.includes("/admin");
  const isAdminRoute = location.pathname === "/admin";

  return (
    <>
      <Navbar expand="lg" className="fixed-top A">
        <Container>
          <Navbar.Brand href="#home">
            <span>
              <i className="ri-book-shelf-fill"></i>
            </span>
            <span> Namaste Felix library</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>

              {/* Show AddProduct link only on admin routes */}
              {isAdminRoute && <Nav.Link href="#link">AddProduct</Nav.Link>}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
