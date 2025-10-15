import React, { useState } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const UserType = ({ onBack }) => {
  const [selectedType, setSelectedType] = useState(null);
  const navigate = useNavigate();

  const handleSelection = (type) => {
    setSelectedType(type);
  };

  const handleContinue = () => {
    if (selectedType === "company") {
      navigate("/company-registration");
    } else if (selectedType === "individual") {
      navigate("/user-registration");
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-4">Choose Your Account Type</h3>

      <Row className="g-4 mb-5">
        <Col md={6}>
          <Card
            className={`h-100 ${
              selectedType === "company"
                ? "border-primary border-3"
                : "border-light"
            }`}
            onClick={() => handleSelection("company")}
            style={{ cursor: "pointer" }}
          >
            <Card.Body className="p-4 text-center">
              <div
                className={`rounded-circle d-inline-flex align-items-center justify-content-center mb-3 ${
                  selectedType === "company" ? "bg-primary" : "bg-light"
                }`}
                style={{ width: "70px", height: "70px" }}
              >
                <span className="fs-2">🏢</span>
              </div>
              <h5 className="fw-bold mb-2">Company Account</h5>
              <p className="text-muted small">
                For organizations providing recommendation services
              </p>
              {selectedType === "company" && (
                <span className="badge bg-primary mt-2">Selected</span>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card
            className={`h-100 ${
              selectedType === "individual"
                ? "border-primary border-3"
                : "border-light"
            }`}
            onClick={() => handleSelection("individual")}
            style={{ cursor: "pointer" }}
          >
            <Card.Body className="p-4 text-center">
              <div
                className={`rounded-circle d-inline-flex align-items-center justify-content-center mb-3 ${
                  selectedType === "individual" ? "bg-primary" : "bg-light"
                }`}
                style={{ width: "70px", height: "70px" }}
              >
                <span className="fs-2">👤</span>
              </div>
              <h5 className="fw-bold mb-2">Individual Account</h5>
              <p className="text-muted small">
                For professionals and students seeking recommendations
              </p>
              {selectedType === "individual" && (
                <span className="badge bg-primary mt-2">Selected</span>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <div className="d-flex justify-content-between">
        <Button variant="outline-secondary" onClick={onBack}>
          Back
        </Button>
        <Button
          variant="primary"
          onClick={handleContinue}
          className="px-4"
          disabled={!selectedType}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default UserType;