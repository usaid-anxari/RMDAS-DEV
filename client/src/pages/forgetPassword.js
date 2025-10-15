import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmail(e.target.value);
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }
    
    try {
      await axios.post("/api/forgot-password", { email });
      setSuccess("Password reset instructions have been sent to your email!");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to send reset instructions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100" style={{ 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "2rem 0"
    }}>
      <Navbar bg="transparent" variant="light" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand 
            className="fw-bold text-white fs-4" 
            style={{ cursor: "pointer" }} 
            onClick={() => navigate("/")}
          >
            Recommendas
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navbar-nav" className="ms-auto border-white" />
          <Navbar.Collapse id="main-navbar-nav" className="justify-content-end">
            <Nav className="align-items-center gap-3 ms-auto">
              <Nav.Link 
                onClick={() => navigate("/")} 
                className="fw-semibold text-white"
                style={{ textDecoration: 'none' }}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                onClick={() => navigate("/companyLogin")} 
                className="fw-semibold text-white"
                style={{ textDecoration: 'none' }}
              >
                Login
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5} xl={4}>
            <Card className="shadow-lg border-0" style={{ 
              borderRadius: "20px",
              backdropFilter: "blur(10px)",
              backgroundColor: "rgba(255, 255, 255, 0.95)"
            }}>
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <div className="mb-3">
                    <div style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto"
                    }}>
                      <i className="fas fa-key" style={{ color: "white", fontSize: "24px" }}></i>
                    </div>
                  </div>
                  <h2 className="fw-bold text-dark mb-2">Reset Password</h2>
                  <p className="text-muted">Enter your email to receive reset instructions</p>
                </div>

                {error && (
                  <Alert variant="danger" className="border-0" style={{ borderRadius: "12px" }}>
                    <i className="fas fa-exclamation-circle me-2"></i>
                    {error}
                  </Alert>
                )}
                
                {success && (
                  <Alert variant="success" className="border-0" style={{ borderRadius: "12px" }}>
                    <i className="fas fa-check-circle me-2"></i>
                    {success}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold text-dark">
                      Email Address
                    </Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="email"
                        value={email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your company email"
                        className="form-control-lg"
                        style={{ 
                          borderRadius: "12px",
                          border: "2px solid #e9ecef",
                          paddingLeft: "45px"
                        }}
                      />
                      <i 
                        className="fas fa-envelope position-absolute" 
                        style={{ 
                          left: "15px", 
                          top: "50%", 
                          transform: "translateY(-50%)",
                          color: "#6c757d"
                        }}
                      ></i>
                    </div>
                  </Form.Group>

                  <Button 
                    variant="primary" 
                    type="submit" 
                    className="w-100 btn-lg mb-4"
                    disabled={isLoading}
                    style={{ 
                      borderRadius: "12px",
                      fontWeight: "600",
                      padding: "12px 24px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none",
                      boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                      transition: "box-shadow 0.3s, background 0.3s, color 0.3s"
                    }}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      "Send Reset Instructions"
                    )}
                  </Button>

                  <div className="text-center">
                    <p className="text-muted mb-0">
                      Remember your password?{" "}
                      <Link 
                        to="/companyLogin" 
                        className="text-decoration-none fw-semibold"
                        style={{ color: "#667eea" }}
                      >
                        Back to Login
                      </Link>
                    </p>
                  </div>
                </Form>
              </Card.Body>
            </Card>

            <div className="text-center mt-4">
              <Link 
                to="/" 
                className="btn btn-outline-dark"
                style={{ borderRadius: "12px" }}
              >
                ← Back to Home
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ForgotPassword;