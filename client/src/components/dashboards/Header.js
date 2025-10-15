import React from "react";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Dropdown from "react-bootstrap/Dropdown";
import Button from "react-bootstrap/Button";
import ProfileImage from "../../assets/images/profile.jpg";
import {
  Bell,
  Search,
  PersonCircle,
  ThreeDotsVertical,
  Plus,
} from "react-bootstrap-icons";

const Header = ({ onToggleSidebar }) => {
  return (
    <Navbar className="dashboard-header" expand="lg">
      <div className="d-flex align-items-center">
        <button
          className="sidebar-toggle btn btn-link"
          onClick={onToggleSidebar}
        >
          <ThreeDotsVertical />
        </button>

        <Form className="search-form">
          <div className="input-group">
            <span className="input-group-text">
              <Search />
            </span>
            <Form.Control
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
          </div>
        </Form>
      </div>

      <Nav className="ms-auto header-nav">
        {/* Request Recommendation Button */}
        <Nav.Item className="me-3">
          <Button 
            variant="primary" 
            className="d-flex align-items-center"
            style={{ borderRadius: "5px" }}
            title="Request Recommendation"
          >
            <Plus size={16} className="me-2" />
            <span className="d-none d-sm-inline">Request Recommendation</span>
            <span className="d-sm-none">Request</span>
          </Button>
        </Nav.Item>

        <Nav.Item className="notification-bell">
          <Nav.Link>
            <Bell size={20} />
            <span className="notification-badge">3</span>
          </Nav.Link>
        </Nav.Item>

        <Dropdown align="end">
          <Dropdown.Toggle variant="link" className="profile-dropdown">
            <div className="d-flex align-items-center">
              <img
                src={ProfileImage}
                alt="Profile"
                width="32"
                height="32"
                className="rounded-circle me-2"
              />
              <span className="d-none d-md-inline">John Doe</span>
            </div>
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item href="/pages/Profile">
              <PersonCircle className="me-2" />
              My Profile
            </Dropdown.Item>
            <Dropdown.Item href="/dashboard/settings">Settings</Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item href="/">Logout</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Nav>
    </Navbar>
  );
};

export default Header;