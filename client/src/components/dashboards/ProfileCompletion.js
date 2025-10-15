import React from "react";
import Card from "react-bootstrap/Card";
import ProgressBar from "react-bootstrap/ProgressBar";
import Button from "react-bootstrap/Button";
import { Person, ArrowRight } from "react-bootstrap-icons";

const ProfileCompletion = () => {
  const completion = 75;
  const items = [
    { label: "Personal Information", completed: true },
    { label: "Education History", completed: true },
    { label: "Work Experience", completed: true },
    { label: "Skills & Expertise", completed: false },
    { label: "Profile Photo", completed: true },
    { label: "Social Links", completed: false }
  ];

  return (
    <Card className="h-100">
      <Card.Header>
        <h5 className="mb-0">Profile Completion</h5>
      </Card.Header>
      <Card.Body>
        <div className="text-center mb-4">
          <div className="profile-completion-chart position-relative d-inline-block">
            <ProgressBar
              now={completion}
              variant="primary"
              style={{ height: '8px', width: '100px' }}
            />
            <div className="completion-percentage position-absolute top-0 start-50 translate-middle">
              <Person size={24} className="text-primary" />
            </div>
          </div>
          <h4 className="mt-2">{completion}% Complete</h4>
          <p className="text-muted">Your profile is almost ready!</p>
        </div>

        <div className="completion-checklist">
          {items.map((item, index) => (
            <div key={index} className="d-flex align-items-center mb-2">
              <div
                className={`checkmark me-2 ${item.completed ? 'completed' : ''}`}
              >
                {item.completed ? '✓' : '○'}
              </div>
              <span className={item.completed ? 'text-decoration-line-through text-muted' : ''}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <Button variant="primary" className="w-100 mt-3">
          Complete Profile <ArrowRight className="ms-1" />
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProfileCompletion;