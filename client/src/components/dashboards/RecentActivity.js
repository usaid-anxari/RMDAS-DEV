import React from "react";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Badge from "react-bootstrap/Badge";
import { Clock, CheckCircle, XCircle, Envelope } from "react-bootstrap-icons";

const ActivityItem = ({ type, person, time, status }) => {
  const getIcon = () => {
    switch (type) {
      case 'request':
        return <Envelope className="text-primary" />;
      case 'completed':
        return <CheckCircle className="text-success" />;
      case 'rejected':
        return <XCircle className="text-danger" />;
      default:
        return <Clock className="text-warning" />;
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case 'completed':
        return <Badge bg="success">Completed</Badge>;
      case 'pending':
        return <Badge bg="warning">Pending</Badge>;
      case 'rejected':
        return <Badge bg="danger">Rejected</Badge>;
      default:
        return null;
    }
  };

  return (
    <ListGroup.Item className="activity-item">
      <div className="d-flex align-items-center">
        <div className="activity-icon me-3">
          {getIcon()}
        </div>
        <div className="activity-details flex-grow-1">
          <h6 className="mb-1">{person}</h6>
          <p className="mb-0 text-muted">
            {type === 'request' ? 'Requested a recommendation' : 
             type === 'completed' ? 'Completed your recommendation' :
             'Declined your recommendation request'}
          </p>
          <small className="text-muted">
            <Clock size={12} className="me-1" />
            {time}
          </small>
        </div>
        {getStatusBadge()}
      </div>
    </ListGroup.Item>
  );
};

const RecentActivity = () => {
  const activities = [
    { type: 'request', person: 'Dr. Sarah Johnson', time: '2 hours ago', status: 'pending' },
    { type: 'completed', person: 'Prof. Michael Chen', time: '1 day ago', status: 'completed' },
    { type: 'request', person: 'Manager Alex Rodriguez', time: '2 days ago', status: 'pending' },
    { type: 'rejected', person: 'Dr. Emily Watson', time: '3 days ago', status: 'rejected' },
    { type: 'completed', person: 'Colleague James Wilson', time: '4 days ago', status: 'completed' }
  ];

  return (
    <Card className="h-100">
      <Card.Header>
        <h5 className="mb-0">Recent Activity</h5>
      </Card.Header>
      <ListGroup variant="flush">
        {activities.map((activity, index) => (
          <ActivityItem key={index} {...activity} />
        ))}
      </ListGroup>
    </Card>
  );
};

export default RecentActivity;