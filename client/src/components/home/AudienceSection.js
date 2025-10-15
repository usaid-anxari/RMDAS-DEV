import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { AUDIENCE_SECTIONS } from "../../constants/homeConstants";

const AudienceSection = () => {
  return (
    <section id="audience" className="py-5">
      {AUDIENCE_SECTIONS.map((section, index) => (
        <React.Fragment key={index}>
          {/* Spacer between sections */}
          {index > 0 && <div style={{ height: "30px" }}></div>}

          <div
            style={{
              position: "relative",
              // For even index (first section), align to right edge
              // For odd index (second section), align to left edge
              left: index % 2 === 0 ? "auto" : "50%",
              right: index % 2 === 0 ? "0" : "auto",
              marginLeft: index % 2 === 0 ? "auto" : "-50vw",
              marginRight: index % 2 === 0 ? "0" : "auto",
              width: "80vw",
              // Add margin to create space from the viewport edge
              marginLeft: index % 2 === 0 ? "20vw" : "-50vw",
            }}
          >
            <div
              style={{
                background: "linear-gradient(135deg, #e6f0fa 0%, #b3d4fc 80%)",
                // Apply border radius only to the image side
                borderRadius:
                  index % 2 === 0 ? "4.5rem 0 0 4.5rem" : "0 4.5rem 4.5rem 0",
                // Add explicit minimum height
                minHeight: "400px",
                // Add a border to visually see the container edges
                border: "2px solid transparent",
                // Ensure content doesn't overflow rounded corners
                overflow: "hidden",
              }}
            >
              <Container className="py-4">
                <Row
                  className="align-items-center"
                  style={{ minHeight: "300px" }}
                >
                  {/* Image Column - Order changes based on configuration */}
                  <Col lg={6} className={section.order}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent:
                          index % 2 === 0 ? "flex-start" : "flex-end",
                        padding: "2rem",
                        // Add extra padding on the rounded side for better visual balance
                        paddingLeft: index % 2 === 0 ? "3rem" : "2rem",
                        paddingRight: index % 2 === 0 ? "2rem" : "3rem",
                        height: "100%",
                      }}
                    >
                      <img
                        src={section.image}
                        alt={`${section.title} using our service`}
                        className="img-fluid"
                        style={{
                          objectFit: "cover",
                          maxHeight: "auto",
                          width: index === 0 ? "100%" : "100%",
                          borderRadius: "10%",
                        }}
                      />
                    </div>
                  </Col>
                  {/* Text Content Column */}
                  <Col
                    lg={6}
                    className={`py-5 px-4 px-lg-5 ${
                      index === 0 ? "order-lg-1" : ""
                    }`}
                  >
                    <div className="mx-auto" style={{ maxWidth: "500px" }}>
                      <h2 className="display-5 fw-bold mb-3">
                        {section.title}
                      </h2>
                      <p className="lead mb-4">{section.description}</p>

                      {/* Get Verified Letters Section */}
                      <div className="mt-4 pt-3 border-top">
                        <h5 className="fw-semibold mb-3">
                          Get Verified Letters
                        </h5>

                        {index === 0 ? (
                          // For Professionals
                          <>
                            <div className="d-flex justify-content-between mb-3">
                              <div>
                                <p className="mb-0 fw-semibold">John Doe</p>
                                <small className="text-muted">
                                  Approved your Letter
                                </small>
                              </div>
                            </div>
                            <div className="d-flex justify-content-between">
                              <div>
                                <p className="mb-0 fw-bold">
                                  Total Links shared
                                </p>
                                <small className="text-muted">26345</small>
                              </div>
                              <div>
                                <p className="mb-0 fw-bold">
                                  Recommendations Approved
                                </p>
                                <small className="text-muted">345</small>
                              </div>
                            </div>
                          </>
                        ) : (
                          // For Companies
                          <>
                            <div className="d-flex justify-content-between mb-3">
                              <div>
                                <p className="mb-0 fw-bold">
                                  Team Collaboration
                                </p>
                                <small className="text-muted">
                                  Manage all requests in one place
                                </small>
                              </div>
                            </div>
                            <div className="d-flex justify-content-between">
                              <div>
                                <p className="mb-0 fw-bold">
                                  Verified Credentials
                                </p>
                                <small className="text-muted">
                                  Authentic employee endorsements
                                </small>
                              </div>
                              <div>
                                <p className="mb-0 fw-bold">Brand Reputation</p>
                                <small className="text-muted">
                                  Enhanced with verified testimonials
                                </small>
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      <Button variant="primary" size="lg" className="mt-3">
                        {section.buttonText}
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Container>
            </div>
          </div>
        </React.Fragment>
      ))}
    </section>
  );
};

export default AudienceSection;
