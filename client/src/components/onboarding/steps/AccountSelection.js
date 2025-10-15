import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AccountSelection = () => {
  const navigate = useNavigate();
  const [returnTo, setReturnTo] = useState(null);

  useEffect(() => {
    // Check if user came from invitation link
    const storedReturnTo = sessionStorage.getItem("returnTo");
    if (storedReturnTo) {
      setReturnTo(storedReturnTo);
    }
  }, []);

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <div className="text-center mb-5">
            <h2>Choose Your Account Type</h2>
            <p className="text-muted">
              {returnTo
                ? "To submit your recommendation, please create an account by selecting the type that best describes you:"
                : "Select the type of account that best describes you"}
            </p>
            {returnTo && (
              <div className="alert alert-info">
                <i className="fas fa-info-circle me-2"></i>
                You'll be redirected back to complete your recommendation after
                account setup.
              </div>
            )}
          </div>

          <Row>
            <Col md={6} className="mb-4">
              <Card className="h-100 text-center border-primary">
                <Card.Body className="d-flex flex-column">
                  <div className="mb-3">
                    <i className="fas fa-user fa-3x text-primary"></i>
                  </div>
                  <Card.Title>Individual Account</Card.Title>
                  <Card.Text className="flex-grow-1">
                    Perfect for students, professionals, and individuals seeking
                    recommendations for personal use.
                  </Card.Text>
                  <Button
                    variant="primary"
                    onClick={() => navigate("/user-registration")}
                    className="mt-auto">
                    Create Individual Account
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-4">
              <Card className="h-100 text-center border-success">
                <Card.Body className="d-flex flex-column">
                  <div className="mb-3">
                    <i className="fas fa-building fa-3x text-success"></i>
                  </div>
                  <Card.Title>Company Account</Card.Title>
                  <Card.Text className="flex-grow-1">
                    Ideal for businesses, organizations, and institutions
                    managing multiple recommendation requests.
                  </Card.Text>
                  <Button
                    variant="success"
                    onClick={() => navigate("/company-registration")}
                    className="mt-auto">
                    Create Company Account
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default AccountSelection;
