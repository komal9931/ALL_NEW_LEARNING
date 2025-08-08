import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import Button from "react-bootstrap/Button";

const Header = () => {
  return (
    <>
      <Navbar
        expand="lg"
        className="bg-body-tertiary"
        sticky="top"
        style={{ boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}
      >
        <Container>
          <Navbar.Brand
            href="/"
            style={{ fontWeight: "bold", fontSize: "1.5rem" }}
          >
            MyShop
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <NavLink className="nav-link" to="/" style={{ margin: "0 10px" }}>
                Home
              </NavLink>
              <NavLink
                className="nav-link"
                to="/admin/addproduct"
                style={{ margin: "0 10px" }}
              >
                Add Product
              </NavLink>
              <NavLink
                className="nav-link"
                to="/admin/adminlist"
                style={{ margin: "0 10px" }}
              >
                Product List
              </NavLink>
            </Nav>
            <Nav>
              <NavLink
                className="nav-link"
                to="/cart"
                style={{
                  marginLeft: "auto",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Button
                  variant="outline-primary"
                  style={{ fontWeight: "bold" }}
                >
                  Cart
                </Button>
              </NavLink>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
