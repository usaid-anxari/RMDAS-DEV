import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Plus, Envelope, Download, Share, Gear, List, Person } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../contexts/ToastContext";

const ActionButton = ({ icon: Icon, label, description, variant = "outline-primary", onClick }) => {
  return (
    <Col md={6} className="mb-3">
      <Button 
        variant={variant} 
        className="action-btn w-100 h-100 py-3"
        onClick={onClick}
      >
        <div className="d-flex flex-column align-items-center">
          <Icon size={24} className="mb-2" />
          <h6 className="mb-1">{label}</h6>
          <small className="text-muted">{description}</small>
        </div>
      </Button>
    </Col>
  );
};

const QuickActions = () => {
  const navigate = useNavigate();
  const { showInfo, showSuccess } = useToast();
  
  const handleNavigation = (path, actionName) => {
    showInfo(`🚀 Navigating to ${actionName}...`);
    setTimeout(() => navigate(path), 300);
  };

  const actions = [
    {
      icon: Plus,
      label: "New Request",
      description: "Ask for a recommendation",
      variant: "primary",
      path: "/dashboard/requests" // Matches the Requests page in sidebar
    },
    {
      icon: Envelope,
      label: "Manage Requests",
      description: "View pending requests",
      path: "/dashboard/requests" // Same as above - goes to requests page
    },
    {
      icon: Download,
      label: "Download PDF",
      description: "Export recommendations",
      path: "/dashboard/recommendations" // Matches My Recommendations in sidebar
    },
    {
      icon: Share,
      label: "Share Profile",
      description: "Share your recommendations",
      path: "/dashboard/profile" // Matches My Profile in sidebar
    },
    {
      icon: Gear,
      label: "Settings",
      description: "Customize preferences",
      path: "/dashboard/settings" // Matches Settings in sidebar
    }
  ];

  return (
    <Card className="h-100">
      <Card.Header>
        <h5 className="mb-0">Quick Actions</h5>
      </Card.Header>
      <Card.Body>
        <Row>
          {actions.map((action, index) => (
            <ActionButton 
              key={index} 
              {...action} 
              onClick={() => handleNavigation(action.path, action.label)}
            />
          ))}
        </Row>
      </Card.Body>
    </Card>
  );
};

export default QuickActions;