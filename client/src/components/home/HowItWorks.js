import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { HOW_IT_WORKS } from "../../constants/homeConstants";

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="howitworks-section py-5 bg-light">
      <Container>
        <h2 className="section-title text-center mb-5">{HOW_IT_WORKS.title}</h2>
        <Row className="align-items-center">
          <Col lg={6}>
            <div className="pe-lg-5">
              <h3 className="fw-bold mb-4">{HOW_IT_WORKS.heading}</h3>
              <p className="lead mb-3 text-muted">{HOW_IT_WORKS.description}</p>
              <Button variant="primary" size="lg" className="mt-3">
                {HOW_IT_WORKS.buttonText}
              </Button>
            </div>
          </Col>
          <Col lg={6}>
            <Card
              className="h-100 border-0 shadow-sm text-center"
              style={{
                background: "linear-gradient(135deg, #e6f0fa 0%, #b3d4fc 100%)",
              }}
            >
              <Card.Body className="p-4">
                <div className="d-flex flex-column align-items-center">
                  {HOW_IT_WORKS.steps.map((step, index) => (
                    <React.Fragment key={index}>
                      <h6 className="fw-bold mb-2">{step.title}</h6>
                      <div
                        className="mb-3 d-flex align-items-center justify-content-center text-start"
                        style={{ maxWidth: "350px", margin: "0 auto" }}
                      >
                        <span
                          className="bg-transparent d-flex align-items-center justify-content-center me-3"
                          style={{
                            width: "50px",
                            height: "30px",
                            borderRadius: "50%",
                          }}
                        >
                          <img
                            src={step.icon}
                            alt={`${step.title} Icon`}
                            style={{ width: "35px", height: "35px" }}
                          />
                        </span>
                        <span className="text-muted">{step.description}</span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HowItWorks;