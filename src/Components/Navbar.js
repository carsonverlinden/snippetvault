import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Form } from "react-bootstrap";
import "./Navbar.css";
import logo from "../Images/Logo.png";

function NavBar({ darkMode, toggleDarkMode }) {
  return (
    <Navbar bg={darkMode ? "dark" : "light"} variant={darkMode ? "dark" : "light"} expand="lg" className="navbar-animated">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-animated d-flex align-items-center gap-2">
          <img src={logo} alt="SnippetVault Logo" className="navbar-logo" />
          SnippetVault
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="nav-link-animated">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="nav-link-animated">About</Nav.Link>
            <Nav.Link as={Link} to="/features" className="nav-link-animated">Features</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="nav-link-animated">Contact</Nav.Link>
            <Nav.Link as={Link} to="/careers" className="nav-link-animated">Careers</Nav.Link>
          </Nav>
          <Form.Check
            type="switch"
            id="dark-mode-switch"
            label={darkMode ? "🌙" : "☀️"}
            checked={darkMode}
            onChange={toggleDarkMode}
            className="dark-mode-toggle"
          />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;