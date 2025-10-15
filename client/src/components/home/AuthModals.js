import React from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";

const AuthModals = ({
  showModal,
  handleCloseModal,
  showLoginModal,
  handleCloseLoginModal,
  handleCompanyRegister,
  handleUserRegister,
  handleCompanyLogin,
  handleUserLogin
}) => {
  return (
    <>
      {/* Get Started Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered size="lg">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold text-primary">Join Recommendas</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center py-4">
          <p className="mb-4 fs-5">Choose your account type to get started:</p>
          <Row className="g-3">
            <Col md={6}>
              <Card
                className="h-100 border-2 cursor-pointer hover-card"
                onClick={handleCompanyRegister}
                style={{ cursor: "pointer" }}
              >
                <Card.Body className="p-4 text-center">
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <span className="text-primary fs-3">🏢</span>
                  </div>
                  <h5 className="fw-bold mb-2">Company Account</h5>
                  <p className="text-muted mb-3">
                    For organizations providing recommendation services
                  </p>
                  <Button variant="primary" className="w-100">
                    Register Company
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card
                className="h-100 border-2 cursor-pointer hover-card"
                onClick={handleUserRegister}
                style={{ cursor: "pointer" }}
              >
                <Card.Body className="p-4 text-center">
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <span className="text-primary fs-3">👤</span>
                  </div>
                  <h5 className="fw-bold mb-2">Individual Account</h5>
                  <p className="text-muted mb-3">
                    For professionals and students seeking recommendations
                  </p>
                  <Button variant="primary" className="w-100">
                    Register Individual
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>

      {/* Login Modal */}
      <Modal show={showLoginModal} onHide={handleCloseLoginModal} centered size="lg">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold text-primary">Sign In to Recommendas</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center py-4">
          <p className="mb-4 fs-5">Choose your account type to sign in:</p>
          <Row className="g-3">
            <Col md={6}>
              <Card
                className="h-100 border-2 cursor-pointer hover-card"
                onClick={handleCompanyLogin}
                style={{ cursor: "pointer" }}
              >
                <Card.Body className="p-4 text-center">
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <span className="text-primary fs-3">🏢</span>
                  </div>
                  <h5 className="fw-bold mb-2">Company Login</h5>
                  <p className="text-muted mb-3">
                    For organizations providing recommendation services
                  </p>
                  <Button variant="primary" className="w-100">
                    Login as Company
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card
                className="h-100 border-2 cursor-pointer hover-card"
                onClick={handleUserLogin}
                style={{ cursor: "pointer" }}
              >
                <Card.Body className="p-4 text-center">
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <span className="text-primary fs-3">👤</span>
                  </div>
                  <h5 className="fw-bold mb-2">Individual Login</h5>
                  <p className="text-muted mb-3">
                    For professionals and students seeking recommendations
                  </p>
                  <Button variant="primary" className="w-100">
                    Login as Individual
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AuthModals;