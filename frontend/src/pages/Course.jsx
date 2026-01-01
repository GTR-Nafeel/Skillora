import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Spinner, Card, Button, Modal } from "react-bootstrap";
import { Play, FileText, Star, ChartNoAxesColumnIcon } from "lucide-react";
import PageBreadcrumbs from "../components/PageBreadcrumbs";
import CourseSidebar from "../components/CourseSidebar";

const Course = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null); // Modal control

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/courses/")
      .then((res) => {
        setCourses(res.data);
        setFilteredCourses(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Filter logic
  useEffect(() => {
    let filtered = courses.filter((course) => {
      return (
        (searchTerm === "" || course.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (category === "" || course.category === category) &&
        (difficulty === "" || course.difficulty === difficulty) &&
        (maxPrice === "" || parseFloat(course.price) <= parseFloat(maxPrice))
      );
    });
    setFilteredCourses(filtered);
  }, [searchTerm, category, difficulty, maxPrice, courses]);

  const clearFilters = () => {
    setSearchTerm("");
    setCategory("");
    setDifficulty("");
    setMaxPrice("");
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading courses...</p>
      </Container>
    );
  }

  return (
    <>
      <PageBreadcrumbs />
      <Container fluid className="mt-5">
        <h4 className="text-center text-muted mb-4">Showing {filteredCourses.length} of {courses.length} Available Courses</h4>


        <Row>
          <Col md={4} lg={3} className="d-none d-md-block">
            <CourseSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              category={category}
              setCategory={setCategory}
              difficulty={difficulty}
              setDifficulty={setDifficulty}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              clearFilters={clearFilters}
            />
          </Col>


          {/* Courses List */}
          <Col md={8} lg={9}>
            <Row className="g-4">
              {filteredCourses.length === 0 ? (
                <p className="text-muted">No courses found with current filters.</p>
              ) : (
                filteredCourses.map((course) => (
                  <Col sm={12} md={6} lg={4} key={course.id}>
                    <Card className="h-100 shadow-sm border border-dark">
                      <div
                        onClick={() =>
                          setSelectedVideo(`http://localhost:8000${course.video}`)
                        }
                        style={{ cursor: "pointer", position: "relative" }}
                      >
                        <Card.Img
                          variant="top"
                          src={course.thumbnail || "/default-course-thumb.jpg"}
                          style={{
                            height: "200px",
                            objectFit: "cover",
                            borderBottom: "1px solid #ccc",
                          }}
                        />
                        <div
                          className="position-absolute top-50 start-50 translate-middle"
                          style={{
                            backgroundColor: "rgba(0, 0, 0, 0.6)",
                            color: "#fff",
                            padding: "8px 14px",
                            borderRadius: "12px",
                            fontWeight: "600",
                          }}
                        >
                          <Play />
                        </div>
                      </div>

                      <Card.Body className="d-flex flex-column justify-content-between text-center">
                        {/* Title */}
                        <Card.Title className="fw-semibold">{course.title}</Card.Title>

                        {/* Icons Row */}
                        <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 mt-2 mb-3">

                          {/* Resources */}
                          <div className="d-flex align-items-center gap-1">
                            <FileText size={18} />
                            <small>{course.resource ? "Docs Available" : "No Docs Available"}</small>
                          </div>

                          {/* Price Pill */}
                          <span className="badge bg-dark px-3 py-1">
                            Rs. {course.price}
                          </span>

                          {/* Rating + Difficulty */}
                          <div className="d-flex align-items-center gap-2">
                            <Star size={18} />
                            <small>{course.rating || "No Ratings Yet"}</small>
                            <span className="text-muted">|</span>
                            <ChartNoAxesColumnIcon size={18} />
                            <small>{course.difficulty || "Unspecified"}</small>
                          </div>

                        </div>


                        {/* Download Button */}
                        {course.resource && (
                          <Button
                            variant="outline-dark"
                            href={`http://localhost:8000${course.resource}`}
                            target="_blank"
                            className="d-flex align-items-center gap-2 w-100 border border-dark"
                          >
                            <FileText size={20} /> Download PDF
                          </Button>
                        )}

                        {/* View Button */}
                        <Button
                          variant="outline-primary"
                          href={`/course/${course.id}`}
                          className="mt-3"
                        >
                          View Full Course
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))
              )}
            </Row>
          </Col>

        </Row>

        {/* Video Modal */}
        <Modal
          show={selectedVideo !== null}
          onHide={() => setSelectedVideo(null)}
          centered
          size="lg"
        >
          <Modal.Body className="p-0">
            <video
              controls
              autoPlay
              width="100%"
              src={selectedVideo}
              className="rounded"
            />
          </Modal.Body>
        </Modal>
      </Container>
    </>
  );
};


export default Course;