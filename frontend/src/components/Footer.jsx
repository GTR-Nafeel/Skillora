import React from "react";
import { Mail, MapPin, Phone, Github, Linkedin, Instagram } from "lucide-react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="text-white pt-5 pb-4" style={{ backgroundColor: "#3a4f4f" }}>
            <Container>
                <Row className="gy-4">
                    {/* Logo + Tagline */}
                    <Col md={4}>
                        <h5 className="fw-bold mb-2">Skillora</h5>
                        <p className="text-white-50">
                            Upskill with real-world dev & cybersecurity lessons.
                            Learn. Build. Grow.
                        </p>
                    </Col>

                    {/* Quick Links */}
                    <Col md={4}>
                        <h6 className="text-uppercase fw-bold mb-3">Quick Links</h6>
                        <ul className="list-unstyled">
                            <li><a href="/courses" className="text-white-50 text-decoration-none">Courses</a></li>
                            <li><a href="/about" className="text-white-50 text-decoration-none">About Us</a></li>
                            <li><a href="/contact" className="text-white-50 text-decoration-none">Contact</a></li>
                            <li><a href="/privacy" className="text-white-50 text-decoration-none">Privacy Policy</a></li>
                        </ul>
                    </Col>

                    {/* Contact Info */}
                    <Col md={4}>
                        <h6 className="text-uppercase fw-bold mb-3">Contact</h6>
                        <p className="mb-2 d-flex align-items-center">
                            <Mail size={18} className="me-2" />
                            <a href="mailto:support@skillora.com" className="text-white-50 text-decoration-none">
                                support@skillora.com
                            </a>
                        </p>
                        <p className="mb-2 d-flex align-items-center">
                            <Phone size={18} className="me-2" />
                            <span className="text-white-50">+92 300 1234567</span>
                        </p>
                        <p className="mb-0 d-flex align-items-center">
                            <MapPin size={18} className="me-2" />
                            <span className="text-white-50">Lahore, Pakistan</span>
                        </p>
                    </Col>
                </Row>

                <hr className="border-light my-4" />

                {/* Bottom Row */}
                <Row className="align-items-center">
                    <Col md={6}>
                        <p className="mb-0 text-white-50">
                            © {currentYear} <strong>SKILLORA</strong>. All rights reserved.
                        </p>
                    </Col>
                    <Col md={6} className="d-flex justify-content-md-end justify-content-center gap-3 mt-3 mt-md-0">
                        <a href="https://github.com/nafeel" target="_blank" rel="noopener noreferrer" className="text-white-50">
                            <Github size={20} />
                        </a>
                        <a href="https://linkedin.com/in/nafeel" target="_blank" rel="noopener noreferrer" className="text-white-50">
                            <Linkedin size={20} />
                        </a>
                        <a href="https://instagram.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-white-50">
                            <Instagram size={20} />
                        </a>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
