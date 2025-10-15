import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../../constants/homeConstants";
import RecommendasLogo from "../../assets/images/RecommendasLogo.png";
import { useAuth0 } from "@auth0/auth0-react";
import { useToast } from "../../contexts/ToastContext";

const Navigation = ({ handleOpenModal, handleOpenLoginModal }) => {
  const { loginWithRedirect, isAuthenticated, logout } = useAuth0();

  const { showInfo, showSuccess } = useToast();

  return (
    <Navbar
      bg="white"
      variant="light"
      expand="lg"
      className="shadow-sm border-bottom py-2"
      style={{ position: "sticky", top: 0, zIndex: 1000 }}>
      <Container>
        <Navbar.Brand className="d-flex align-items-center gap-2 fw-bold text-primary fs-3">
          <img
            src={RecommendasLogo}
            alt="Recommendas Logo"
            style={{ height: 58 }}
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar-nav" className="ms-auto" />
        <Navbar.Collapse id="main-navbar-nav" className="justify-content-end">
          <Nav className="align-items-center gap-4 ms-auto">
            {NAV_LINKS.map((link, index) => (
              <Nav.Link
                key={index}
                href={link.href}
                className="fw-semibold text-primary nav-hover">
                {link.label}
              </Nav.Link>
            ))}
            <Button
              variant="primary"
              size="sm"
              className="fw-semibold px-3 me-2"
              onClick={() => {
                showInfo("🔐 Redirecting to signup...");
                setTimeout(() => {
                  loginWithRedirect({
                    authorizationParams: {
                      screen_hint: "signup",
                    },
                  });
                }, 300);
              }}
              style={{ borderRadius: 20 }}>
              Signup
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
