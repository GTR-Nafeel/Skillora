import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Button, Card, ListGroup, Carousel } from "react-bootstrap";
import {
    CheckCircle, User, ChevronLeft, ChevronRight, Rocket, LogIn, ShoppingCart,
    Github, Linkedin, Phone, Instagram, Twitter, Facebook, Youtube, Activity, Globe, BookOpen
} from "lucide-react";
import { useNavigate } from "react-router-dom";


const Home = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get("http://localhost:8000/api/courses/")
            .then((res) => {
                console.log("Fetched courses:", res.data); // Debugging log
                setCourses(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching courses:", err);
                setLoading(false);
            });
    }, []);

    console.log("Courses state:", courses); // Debugging log

    if (loading)
        return (
            <Container className="mt-5 text-center">
                <p>Loading courses...</p>
            </Container>
        );

    if (courses.length === 0)
        return (
            <Container className="mt-5 text-center">
                <p>No courses found 😢</p>
            </Container>
        );

    const featuredCourse = courses[0] || {
        title: "Sample Course",
        description: "This is a sample course description.",
        thumbnail: "/images/placeholder.jpg",
        video: "",
        price: "0.00",
    };

    return (
        <>
            {/* 🌟 Hero Section */}
            <section
                className="text-white text-center d-flex flex-column justify-content-center align-items-center position-relative overflow-hidden hero-section"
                style={{
                    backgroundImage: `url('/images/herobg.jpg')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    minHeight: '90vh',
                    padding: '60px 20px',
                }}
            >
                {/* 🔮 Fullscreen Glassy Overlay */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                        backdropFilter: 'blur(6px)',
                        background: 'rgba(255, 255, 255, 0.08)',
                        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                        zIndex: 0,
                    }}
                ></div>

                {/* 🎯 Main Content */}
                <div style={{ zIndex: 1 }}>
                    <img
                        src="/images/logo4.png"
                        alt="Site Logo"
                        style={{
                            maxWidth: "320px",
                            filter: "drop-shadow(0 0 12px rgba(255,255,255,0.2))",
                        }}
                        className="mb-4"
                    />
                    <h3 className="fw-bold mb-3 text-glow">An Educational Platform Where You Can Master Courses</h3>
                    <p className="lead mb-4 fs-4 fst-italic">Your journey from beginner to pro starts here.</p>

                    <div className="d-flex gap-3 justify-content-center flex-wrap">
                        <Button
                            variant="light"
                            size="lg"
                            href="/course"
                            className="d-flex align-items-center gap-2 px-4 shadow glow-button"
                        >
                            <Rocket size={20} />
                            Buy Course
                        </Button>
                        <Button
                            variant="outline-light"
                            size="lg"
                            href="/login"
                            className="d-flex align-items-center gap-2 px-4"
                        >
                            <LogIn size={20} />
                            Login
                        </Button>
                    </div>
                </div>
            </section>

            {/* 🌟 About Us Section */}
            <section
                style={{
                    background: "linear-gradient(135deg, #a1ccfd, #d8abff)", // Matches pastel theme
                    padding: "80px 0",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <Container>
                    <Row className="align-items-center flex-column-reverse flex-md-row">
                        {/* Text Column */}
                        <Col md={6} className="text-center text-md-start mt-4 mt-md-0">
                            <h2 className="fw-bold mb-3 text-glow">
                                About Us
                            </h2>
                            <p className="text-dark fs-5">
                                At <strong>SKILLORA</strong>, we believe learning should be
                                exciting, accessible, and empowering. Our mission is to
                                connect learners with world-class instructors through engaging
                                courses that spark curiosity and build skills for the future.
                            </p>
                            <p className="text-dark fs-5">
                                Whether you’re exploring a new hobby or advancing your career,
                                we’re here to provide the tools, guidance, and community you
                                need to succeed.
                            </p>
                            <Button
                                variant="primary"
                                size="lg"
                                className="mt-3 px-4 d-flex align-items-center gap-2 glow-button"
                                onClick={() => {
                                    console.log("Button clicked");
                                    navigate("/course");
                                }}
                                style={{ cursor: "pointer" }}
                            >
                                <BookOpen size={20} />
                                Our Courses
                            </Button>

                        </Col>

                        {/* Image Column */}
                        <Col md={6} className="text-center">
                            <img
                                src="/images/aboutpic.jpg" // Replace with your own image path
                                alt="About Us"
                                style={{
                                    borderRadius: "16px",
                                    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                                    maxWidth: "100%",
                                    height: "auto",
                                }}
                                className="hover-scale"
                            />
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* 🎠 Featured Carousel */}
            <section
                style={{
                    background: "linear-gradient(135deg, #4ec2f8ff, #dff6ff)",
                    padding: "60px 0",
                }}
            >
                <Container>
                    <h3 className="text-center mb-5 fw-bold text-dark border-bottom border-secondary pb-3">
                        <Activity size={24} className="me-2 text-warning d-inline-block" />Featured Courses
                    </h3>

                    <Carousel
                        indicators={false}
                        controls={true}
                        interval={null}
                        prevIcon={<ChevronLeft size={32} className="text-primary" />}
                        nextIcon={<ChevronRight size={32} className="text-primary" />}
                    >
                        {Array.from({ length: Math.ceil(courses.length / 3) }, (_, i) => (
                            <Carousel.Item key={i}>
                                <Row className="justify-content-center">
                                    {courses.slice(i * 3, i * 3 + 3).map((course) => (
                                        <Col md={4} key={course.id} className="mb-4">
                                            <Card className="h-100 shadow-sm border-0 course-card">
                                                <Card.Img
                                                    variant="top"
                                                    src={course.thumbnail}
                                                    style={{
                                                        height: "200px",
                                                        objectFit: "cover",
                                                        borderTopLeftRadius: "8px",
                                                        borderTopRightRadius: "8px",
                                                    }}
                                                />
                                                <Card.Body className="d-flex flex-column justify-content-between text-center">
                                                    <div>
                                                        <Card.Title className="fw-semibold">{course.title}</Card.Title>
                                                        <Card.Text className="text-muted">
                                                            {course.description.length > 90
                                                                ? course.description.substring(0, 90) + "..."
                                                                : course.description}
                                                        </Card.Text>
                                                    </div>
                                                    <div>
                                                        <h5 className="text-success fw-bold">${course.price}</h5>
                                                        <Button
                                                            variant="outline-primary"
                                                            href={`/course/${course.id}`}
                                                            className="mt-2"
                                                        >
                                                            View Course
                                                        </Button>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </Col>
                                    ))}
                                </Row>
                            </Carousel.Item>
                        ))}
                    </Carousel>
                </Container>
            </section>

            {/* 📚 What You'll Learn */}
            <section
                style={{
                    background: "linear-gradient(135deg, rgba(151, 255, 151, 1), rgba(88, 194, 255, 1))",
                    padding: "60px 0",
                }}
            >
                <Container>
                    <h3 className="text-center mb-5 fw-bold text-dark border-bottom border-secondary pb-3">
                        <Activity size={24} className="me-2 text-success" />
                        What You'll Learn
                    </h3>
                    <Row className="justify-content-center">
                        <Col md={8}>
                            <ListGroup variant="flush" className="bg-white rounded shadow p-3 hover-border">
                                <ListGroup.Item className="d-flex align-items-center gap-3 border-0 py-3">
                                    <CheckCircle className="text-primary" size={20} />
                                    Build real-world websites & apps
                                </ListGroup.Item>
                                <ListGroup.Item className="d-flex align-items-center gap-3 border-0 py-3">
                                    <CheckCircle className="text-primary" size={20} />
                                    Learn HTML, CSS, JavaScript, React
                                </ListGroup.Item>
                                <ListGroup.Item className="d-flex align-items-center gap-3 border-0 py-3">
                                    <CheckCircle className="text-primary" size={20} />
                                    Backend with Django & REST APIs
                                </ListGroup.Item>
                                <ListGroup.Item className="d-flex align-items-center gap-3 border-0 py-3">
                                    <CheckCircle className="text-primary" size={20} />
                                    Connect Stripe for real payments
                                </ListGroup.Item>
                                <ListGroup.Item className="d-flex align-items-center gap-3 border-0 py-3">
                                    <CheckCircle className="text-primary" size={20} />
                                    Launch your fullstack career
                                </ListGroup.Item>
                            </ListGroup>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* 💸 Pricing Section */}
            <section
                className="text-center text-dark"
                style={{
                    background: "linear-gradient(135deg, #97ff97, #58c2ff)",
                    padding: "80px 20px",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "-50px",
                        left: "-50px",
                        width: "200px",
                        height: "200px",
                        background: "radial-gradient(circle, rgba(255,255,255,0.4), transparent)",
                        borderRadius: "50%",
                        zIndex: 0,
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        bottom: "-50px",
                        right: "-50px",
                        width: "200px",
                        height: "200px",
                        background: "radial-gradient(circle, rgba(255,255,255,0.4), transparent)",
                        borderRadius: "50%",
                        zIndex: 0,
                    }}
                />

                <div style={{ position: "relative", zIndex: 1 }}>
                    <h2 className="fw-bold display-5 mb-3">
                        <Activity size={32} className="me-2 text-success" />
                        Just ${featuredCourse.price}
                    </h2>
                    <p className="lead mb-4">One-time payment. Lifetime access. No subscriptions. No BS.</p>

                    <div className="text-center mt-4">
                        <Button variant="success" size="lg" className="px-4 d-inline-flex align-items-center gap-2">
                            <ShoppingCart size={20} />
                            Buy Now
                        </Button>
                    </div>

                </div>
            </section>

            {/* 👨‍🏫 Instructor */}
            <section
                style={{
                    background: "linear-gradient(135deg, #fff0f5, #e0c3fc)",
                    padding: "60px 0",
                }}
            >
                <Container className="text-center">
                    <div className="d-flex flex-column align-items-center">
                        <div className="instructor-img-wrapper mb-3">
                            <img
                                src="/images/placeholder.jpg"
                                alt="Instructor"
                                className="rounded-circle instructor-img"
                            />
                        </div>

                        <h4 className="fw-bold d-flex align-items-center justify-content-center gap-2">
                            <User size={28} /> Meet the Instructor - <span className="text-success">M. Nafeel Masood</span>
                        </h4>

                        <p className="text-muted px-3 px-md-5">
                            <span className="fst-italic">Hey there!</span> I'm{" "}
                            <strong>Nafeel</strong> — a fullstack wizard & cybersecurity ninja.
                            With over <strong>1000+ students</strong> under my belt, I make sure
                            learning is fun, practical, and project-focused. Expect zero fluff.
                            Just real skills.
                            <br />
                            <span className="fst-italic">Contact me on the links below to get in touch!</span>
                        </p>

                        <div className="d-flex flex-wrap justify-content-center gap-3 mt-3">
                            <a
                                href="https://github.com/nafeel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-dark btn-md d-flex align-items-center gap-2 social-hover"
                            >
                                <Github size={24} /> GitHub
                            </a>

                            <a
                                href="https://linkedin.com/in/nafeel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary btn-md d-flex align-items-center gap-2 social-hover"
                            >
                                <Linkedin size={24} /> LinkedIn
                            </a>

                            <a
                                href="https://wa.me/923001234567"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-success btn-md d-flex align-items-center gap-2 social-hover"
                            >
                                <Phone size={24} /> WhatsApp
                            </a>

                            <a
                                href="https://instagram.com/nafeel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-danger btn-md d-flex align-items-center gap-2 social-hover"
                                style={{ backgroundColor: '#E1306C', borderColor: '#E1306C' }} // Insta pinkish-red
                            >
                                <Instagram size={24} /> Instagram
                            </a>

                            <a
                                href="https://x.com/nafeel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-dark btn-md d-flex align-items-center gap-2 social-hover"
                            >
                                <Twitter size={24} /> X (Twitter)
                            </a>

                            <a
                                href="https://facebook.com/nafeel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary btn-md d-flex align-items-center gap-2 social-hover"
                                style={{ backgroundColor: '#1877F2' }}
                            >
                                <Facebook size={24} /> Facebook
                            </a>

                            <a
                                href="https://youtube.com/@nafeel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-danger btn-md d-flex align-items-center gap-2 social-hover"
                            >
                                <Youtube size={24} /> YouTube
                            </a>
                            <a
                                href="https://website.com/nafeel"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-md d-flex align-items-center gap-2 social-hover text-white"
                                style={{
                                    backgroundColor: '#6c757d', // Bootstrap's "secondary" grey
                                    borderColor: '#6c757d',
                                }}
                            >
                                <Globe size={24} /> My Website
                            </a>

                        </div>

                    </div>
                </Container>
            </section>
        </>
    );
};

export default Home;
