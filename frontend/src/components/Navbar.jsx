import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Menu, LogIn, ShoppingCart, User } from "lucide-react";
import { useLocation } from "react-router-dom";

const AppNavbar = () => {
    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <Navbar expand="lg" bg="light" variant="light" sticky="top" className="custom-navbar">
            <Container>
                <Navbar.Brand href="/" className="d-flex align-items-center gap-2">
                    <img
                        src="/images/logo6.png"
                        alt="Site Logo"
                        width="120"
                        className="d-inline-block align-top"
                    />
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav">
                    <Menu size={24} />
                </Navbar.Toggle>

                <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                    <Nav className="me-3">
                        <Nav.Link
                            href="/"
                            className={`nav-hover ${currentPath === "/" ? "active-tab" : ""}`}
                        >
                            Home
                        </Nav.Link>
                        <Nav.Link
                            href="/course"
                            className={`nav-hover ${currentPath.startsWith("/course") ? "active-tab" : ""}`}
                        >
                            Courses
                        </Nav.Link>
                        <Nav.Link
                            href="#contact"
                            className={`nav-hover ${currentPath === "/#contact" ? "active-tab" : ""}`}
                        >
                            Contact
                        </Nav.Link>
                    </Nav>

                    <div className="d-flex gap-2">
                        <Button variant="outline-primary" href="/login">
                            <LogIn size={16} className="me-1" />
                            Login
                        </Button>
                        <Button variant="outline-primary" href="/signup">
                            <User size={16} className="me-1" />
                            Sign Up
                        </Button>
                        <Button variant="primary" href="/course">
                            <ShoppingCart size={16} className="me-1" />
                            Buy Course
                        </Button>
                    </div>

                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;
