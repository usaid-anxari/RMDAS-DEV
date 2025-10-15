import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { HERO_CONTENT } from "../../constants/homeConstants";

const HeroSection = () => {
  return (
    <section className="hero-section py-5 position-relative overflow-hidden" 
      style={{
        background: "linear-gradient(135deg, #f8f9ff 0%, #ffffff 50%, #f0f4ff 100%)",
        minHeight: "100vh"
      }}>
      
      {/* Enhanced floating decoration elements */}
      <div className="position-absolute top-0 end-0" style={{ top: "-100px", right: "-100px", zIndex: 0 }}>
        <div 
          style={{
            width: "300px",
            height: "300px",
            background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%)",
            borderRadius: "50%",
            filter: "blur(40px)"
          }}
        />
      </div>
      
      <div className="position-absolute bottom-0 start-0" style={{ bottom: "-150px", left: "-150px", zIndex: 0 }}>
        <div 
          style={{
            width: "400px",
            height: "400px",
            background: "linear-gradient(135deg, rgba(74, 144, 226, 0.08) 0%, rgba(155, 89, 182, 0.04) 100%)",
            borderRadius: "50%",
            filter: "blur(60px)"
          }}
        />
      </div>

      <Container style={{ position: "relative", zIndex: 1 }}>
        <Row className="align-items-center min-vh-100">
          {/* Left Column - Main Content */}
          <Col lg={6} className="pe-lg-5 mb-5 mb-lg-0">
            {/* Enhanced Titles */}
            <div className="mb-4">
              <h2
                className="display-4 fw-bold mb-2"
                style={{
                  lineHeight: "1.1",
                  background: "linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}
              >
                {HERO_CONTENT.title}
              </h2>
              <h2
                className="display-4 fw-bold mb-3"
                style={{
                  lineHeight: "1.1",
                  color: "#2c3e50"
                }}
              >
                {HERO_CONTENT.title1}
              </h2>
            </div>

            {/* Enhanced Subtitle */}
            <p 
              className="mb-5 text-muted lead"
              style={{ 
                fontSize: "1.25rem",
                lineHeight: "1.6",
                color: "#6c757d",
                fontWeight: "400"
              }}
            >
              {HERO_CONTENT.subtitle}
            </p>

            {/* Enhanced Email Signup Form */}
            <div className="mb-5">
              <div
                className="d-flex gap-3 p-2 shadow-lg"
                style={{ 
                  maxWidth: "500px",
                  borderRadius: "16px",
                  backgroundColor: "white",
                  border: "1px solid #e9ecef"
                }}
              >
                <input
                  type="email"
                  className="form-control border-0 py-3 px-4"
                  placeholder={HERO_CONTENT.placeholder}
                  aria-label="Email"
                  style={{
                    fontSize: "1rem",
                    backgroundColor: "transparent",
                    boxShadow: "none"
                  }}
                />
                <button
                  className="btn px-4 py-3 border-0 flex-shrink-0"
                  type="button"
                  style={{
                    fontWeight: "600",
                    fontSize: "1rem",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                    transition: "all 0.3s ease",
                    minWidth: "140px"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 8px 25px rgba(102, 126, 234, 0.5)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
                  }}
                >
                  Get Started
                </button>
              </div>
              
              {/* Trust indicators */}
              <div className="d-flex align-items-center mt-3 text-muted">
                <small className="me-3">
                  <i className="fas fa-check-circle me-1" style={{ color: "#28a745" }}></i>
                  Free
                </small>
                <small className="me-3">
                  <i className="fas fa-shield-alt me-1" style={{ color: "#007bff" }}></i>
                  Secure & Private
                </small>
                <small>
                  <i className="fas fa-clock me-1" style={{ color: "#ffc107" }}></i>
                  Setup in 2 minutes
                </small>
              </div>
            </div>
          </Col>

          {/* Right Column - Enhanced Feature Cards */}
          <Col lg={6} className="ps-lg-5">
            <div className="position-relative">
              {/* Main Feature Image with better styling */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "500px",
                  height: "550px",
                  margin: "0 auto"
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "80%",
                    height: "100%",
                    borderRadius: "24px",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    boxShadow: "0 20px 60px rgba(102, 126, 234, 0.3)",
                    overflow: "hidden"
                  }}
                >
                  <img
                    src="/images/hero-bg.png"
                    alt="Hero background"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: 0.9
                    }}
                  />
                  <img
                    src="/images/hero-image.png"
                    alt="Recommendation dashboard"
                    style={{
                      position: "absolute",
                      left: "65%",
                      top: "24%",
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      transform: "translateX(-50%) scale(3.2)",
                      zIndex: 2
                    }}
                  />
                </div>
              </div>

              {/* Enhanced Floating Feature Cards */}
              <div
                className="position-absolute"
                style={{ 
                  left: "-40px", 
                  top: "60px", 
                  zIndex: 3,
                  animation: "float 6s ease-in-out infinite"
                }}
              >
                <div
                  className="text-white shadow-lg rounded-4 p-4"
                  style={{ 
                    width: "180px", 
                    background: "linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)"
                  }}
                >
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      <i className="fas fa-paper-plane" style={{ fontSize: "1.2rem" }}></i>
                    </div>
                    <h6 className="fw-bold mb-0 ms-3" style={{ fontSize: "1.1rem" }}>
                      Invite
                    </h6>
                  </div>
                  <p className="text-white mb-0 opacity-90" style={{ fontSize: "0.85rem", lineHeight: "1.4" }}>
                    Send a request to anyone—a professor, colleague, client, or manager.
                  </p>
                </div>
              </div>

              <div
                className="position-absolute"
                style={{ 
                  right: "-20px", 
                  top: "40px", 
                  zIndex: 3,
                  animation: "float 6s ease-in-out infinite 2s"
                }}
              >
                <div
                  className="shadow-lg rounded-4 p-4"
                  style={{ 
                    width: "180px", 
                    background: "linear-gradient(135deg, #9B59B6 0%, #8E44AD 100%)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)"
                  }}
                >
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      <i className="fas fa-edit text-white" style={{ fontSize: "1.2rem" }}></i>
                    </div>
                    <h6 className="fw-bold mb-0 ms-3 text-white" style={{ fontSize: "1.1rem" }}>
                      Write & Sign
                    </h6>
                  </div>
                  <p className="text-white mb-0 opacity-90" style={{ fontSize: "0.85rem", lineHeight: "1.4" }}>
                    They write the letter, improve it with AI (optional), and sign digitally.
                  </p>
                </div>
              </div>

              <div
                className="position-absolute"
                style={{ 
                  left: "50%", 
                  transform: "translateX(-50%)",
                  bottom: "-20px", 
                  zIndex: 2,
                  animation: "float 6s ease-in-out infinite 4s"
                }}
              >
                <div
                  className="text-white shadow-lg rounded-4 p-4"
                  style={{ 
                    width: "200px", 
                    background: "linear-gradient(135deg, #E67E22 0%, #D35400 100%)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.1)"
                  }}
                >
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      <i className="fas fa-share-alt" style={{ fontSize: "1.2rem" }}></i>
                    </div>
                    <h6 className="fw-bold mb-0 ms-3" style={{ fontSize: "1.1rem" }}>
                      Publish or Keep Private
                    </h6>
                  </div>
                  <p className="text-white mb-0 opacity-90" style={{ fontSize: "0.85rem", lineHeight: "1.4" }}>
                    Control how your recommendation is shared—public profile, private trust code, or PDF download.
                  </p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .hero-section {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;