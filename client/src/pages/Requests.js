import React, { useState, useRef } from "react";
import DashboardLayout from "../components/dashboards/DashboardLayout";
import { Card, Button, Row, Col, Modal, Form, Tab, Tabs, Badge } from "react-bootstrap";
import { Plus, Download, Envelope, Eye, Clock, CheckCircle, XCircle } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Requests = () => {
  const navigate = useNavigate();
  const tableRef = useRef();
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [activeTab, setActiveTab] = useState("pending");
  const [downloading, setDownloading] = useState(false);
  const [newRequest, setNewRequest] = useState({
    name: "",
    email: "",
    relationship: "",
    message: "",
    deadline: "",
  });

  // Sample data for requests
  const sentRequests = [
    { id: 1, name: "Dr. Sarah Johnson", date: "2023-10-15", status: "completed", type: "Academic" },
    { id: 2, name: "Prof. Michael Chen", date: "2023-10-10", status: "pending", type: "Academic" },
    { id: 3, name: "Manager Alex Rodriguez", date: "2023-09-28", status: "pending", type: "Professional" },
    { id: 4, name: "Dr. Emily Watson", date: "2023-09-15", status: "declined", type: "Academic" },
  ];

  const receivedRequests = [
    { id: 1, name: "John Smith", date: "2023-10-12", status: "pending", position: "Software Engineer" },
    { id: 2, name: "Maria Garcia", date: "2023-10-05", status: "pending", position: "Data Analyst" },
  ];

  // Calculate statistics
  const pendingRequests = [...sentRequests, ...receivedRequests].filter((req) => req.status === "pending").length;
  const completedRequests = sentRequests.filter((req) => req.status === "completed").length;
  const declinedRequests = sentRequests.filter((req) => req.status === "declined").length;
  const totalRequests = sentRequests.length + receivedRequests.length;

  // Handle new request form submission
  const handleNewRequest = (e) => {
    e.preventDefault();
    // Basic validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newRequest.email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (newRequest.deadline && new Date(newRequest.deadline) < new Date()) {
      alert("Deadline must be a future date.");
      return;
    }
    // Mock backend API call
    console.log("New request:", newRequest);
    alert("Request sent successfully!");
    setShowNewRequestModal(false);
    setNewRequest({
      name: "",
      email: "",
      relationship: "",
      message: "",
      deadline: "",
    });
  };

  // Handle input changes in new request form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRequest({
      ...newRequest,
      [name]: value,
    });
  };

  // Handle closing new request modal
  const handleCloseNewRequestModal = () => {
    setShowNewRequestModal(false);
    setNewRequest({
      name: "",
      email: "",
      relationship: "",
      message: "",
      deadline: "",
    });
  };

  // Download all requests as PDF
  const downloadAllRequests = async () => {
    setDownloading(true);
    try {
      const input = tableRef.current;
      if (!input) {
        throw new Error("Table reference not found");
      }
      const canvas = await html2canvas(input, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("all-requests-overview.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  // View request details
  const viewRequestDetails = (request) => {
    // In a real app, navigate to a details page or open a modal
    alert(`Viewing details for request from ${request.name}`);
    // Example navigation: navigate(`/request/${request.id}`);
  };

  // Handle accept/decline actions
  const handleAcceptRequest = (request) => {
    // Mock backend API call
    console.log(`Accepting request from ${request.name}`);
    alert(`Request from ${request.name} accepted.`);
  };

  const handleDeclineRequest = (request) => {
    // Mock backend API call
    console.log(`Declining request from ${request.name}`);
    alert(`Request from ${request.name} declined.`);
  };

  // Get status badge variant
  const getStatusVariant = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "pending":
        return "warning";
      case "declined":
        return "danger";
      default:
        return "secondary";
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="text-success me-1" />;
      case "pending":
        return <Clock className="text-warning me-1" />;
      case "declined":
        return <XCircle className="text-danger me-1" />;
      default:
        return <Clock className="text-secondary me-1" />;
    }
  };

  // Render pending requests table (replacing RecommendationRequests component)
  const renderPendingRequests = () => {
    const pending = [...sentRequests, ...receivedRequests].filter((req) => req.status === "pending");
    return (
      <Card.Body className="p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0" ref={tableRef}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type/Position</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pending.map((request) => (
                <tr key={request.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src="/images/avatar-placeholder.png"
                        alt={`Avatar of ${request.name}`}
                        width="32"
                        height="32"
                        className="rounded-circle me-2"
                        onError={(e) => (e.target.src = "https://via.placeholder.com/32")}
                      />
                      {request.name}
                    </div>
                  </td>
                  <td>{request.type || request.position}</td>
                  <td>
                    {new Date(request.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td>
                    <Badge bg={getStatusVariant(request.status)}>
                      {getStatusIcon(request.status)} {request.status}
                    </Badge>
                  </td>
                  <td>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => viewRequestDetails(request)}
                      title="View request details"
                      aria-label={`View request details from ${request.name}`}
                    >
                      <Eye size={16} />
                    </Button>
                    {request.position && (
                      <>
                        <Button
                          variant="success"
                          size="sm"
                          className="ms-1"
                          onClick={() => handleAcceptRequest(request)}
                          title="Accept request"
                          aria-label={`Accept request from ${request.name}`}
                        >
                          Accept
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          className="ms-1"
                          onClick={() => handleDeclineRequest(request)}
                          title="Decline request"
                          aria-label={`Decline request from ${request.name}`}
                        >
                          Decline
                        </Button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card.Body>
    );
  };

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="mb-1">Recommendation Requests</h2>
            <p className="text-muted">Manage your requests and track their status</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowNewRequestModal(true)}
            aria-label="Create new recommendation request"
          >
            <Plus size={20} className="me-2" />
            New Request
          </Button>
        </div>

        <Row>
          <Col lg={12}>
            <Card>
              <Card.Header>
                <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-0">
                  <Tab
                    eventKey="pending"
                    title={
                      <span>
                        Pending Requests <Badge bg="warning">{pendingRequests}</Badge>
                      </span>
                    }
                  >
                    {renderPendingRequests()}
                  </Tab>
                  <Tab eventKey="sent" title="Sent Requests">
                    <Card.Body className="p-0">
                      <div className="table-responsive">
                        <table className="table table-hover mb-0" ref={tableRef}>
                          <thead>
                            <tr>
                              <th>Recipient</th>
                              <th>Type</th>
                              <th>Date Sent</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sentRequests.map((request) => (
                              <tr key={request.id}>
                                <td>
                                  <div className="d-flex align-items-center">
                                    <img
                                      src="/images/avatar-placeholder.png"
                                      alt={`Avatar of ${request.name}`}
                                      width="32"
                                      height="32"
                                      className="rounded-circle me-2"
                                      onError={(e) => (e.target.src = "https://via.placeholder.com/32")}
                                    />
                                    {request.name}
                                  </div>
                                </td>
                                <td>{request.type}</td>
                                <td>
                                  {new Date(request.date).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })}
                                </td>
                                <td>
                                  <Badge bg={getStatusVariant(request.status)}>
                                    {getStatusIcon(request.status)} {request.status}
                                  </Badge>
                                </td>
                                <td>
                                  <Button
                                    variant="outline-primary"
                                    size="sm"
                                    onClick={() => viewRequestDetails(request)}
                                    title="View request details"
                                    aria-label={`View request details from ${request.name}`}
                                  >
                                    <Eye size={16} />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card.Body>
                  </Tab>
                  <Tab
                    eventKey="received"
                    title={
                      <span>
                        Received Requests <Badge bg="warning">{receivedRequests.length}</Badge>
                      </span>
                    }
                  >
                    <Card.Body className="p-0">
                      <div className="table-responsive">
                        <table className="table table-hover mb-0" ref={tableRef}>
                          <thead>
                            <tr>
                              <th>Requester</th>
                              <th>Position</th>
                              <th>Date Received</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {receivedRequests.map((request) => (
                              <tr key={request.id}>
                                <td>
                                  <div className="d-flex align-items-center">
                                    <img
                                      src="/images/avatar-placeholder.png"
                                      alt={`Avatar of ${request.name}`}
                                      width="32"
                                      height="32"
                                      className="rounded-circle me-2"
                                      onError={(e) => (e.target.src = "https://via.placeholder.com/32")}
                                    />
                                    {request.name}
                                  </div>
                                </td>
                                <td>{request.position}</td>
                                <td>
                                  {new Date(request.date).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })}
                                </td>
                                <td>
                                  <Badge bg={getStatusVariant(request.status)}>
                                    {getStatusIcon(request.status)} {request.status}
                                  </Badge>
                                </td>
                                <td>
                                  <Button
                                    variant="success"
                                    size="sm"
                                    className="me-1"
                                    onClick={() => handleAcceptRequest(request)}
                                    title="Accept request"
                                    aria-label={`Accept request from ${request.name}`}
                                  >
                                    Accept
                                  </Button>
                                  <Button
                                    variant="danger"
                                    size="sm"
                                    onClick={() => handleDeclineRequest(request)}
                                    title="Decline request"
                                    aria-label={`Decline request from ${request.name}`}
                                  >
                                    Decline
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card.Body>
                  </Tab>
                </Tabs>
              </Card.Header>
            </Card>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col lg={6}>
            <Card>
              <Card.Header>
                <h5 className="mb-0">Request Statistics</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <span>Pending Requests</span>
                  <strong>{pendingRequests}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Completed Requests</span>
                  <strong>{completedRequests}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Declined Requests</span>
                  <strong>{declinedRequests}</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Total Requests</span>
                  <strong>{totalRequests}</strong>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <Card.Header>
                <h5 className="mb-0">Quick Actions</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-grid gap-2">
                  <Button
                    variant="outline-primary"
                    onClick={() => setActiveTab("sent")}
                    aria-label="View sent requests"
                  >
                    View Sent Requests
                  </Button>
                  <Button
                    variant="outline-primary"
                    onClick={() => setActiveTab("received")}
                    aria-label="View received requests"
                  >
                    View Received Requests
                  </Button>
                  <Button
                    variant="outline-primary"
                    onClick={downloadAllRequests}
                    disabled={downloading}
                    aria-label="Download all requests as PDF"
                  >
                    <Download className="me-2" size={16} />
                    {downloading ? "Generating..." : "Download All Requests"}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* New Request Modal */}
        <Modal show={showNewRequestModal} onHide={handleCloseNewRequestModal} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>New Recommendation Request</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleNewRequest}>
            <Modal.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Recipient Name *</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={newRequest.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter recipient's full name"
                      aria-label="Recipient's full name"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email Address *</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={newRequest.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter recipient's email"
                      aria-label="Recipient's email address"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Relationship *</Form.Label>
                <Form.Select
                  name="relationship"
                  value={newRequest.relationship}
                  onChange={handleInputChange}
                  required
                  aria-label="Select relationship with recipient"
                >
                  <option value="">Select relationship</option>
                  <option value="Professor">Professor</option>
                  <option value="Manager">Manager</option>
                  <option value="Colleague">Colleague</option>
                  <option value="Mentor">Mentor</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Deadline</Form.Label>
                <Form.Control
                  type="date"
                  name="deadline"
                  value={newRequest.deadline}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split("T")[0]} // Prevent past dates
                  aria-label="Request deadline"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Personal Message (Optional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  value={newRequest.message}
                  onChange={handleInputChange}
                  placeholder="Add a personal message to your request..."
                  aria-label="Personal message for request"
                />
              </Form.Group>
              <div className="alert alert-info">
                <strong>Tip:</strong> Personalize your request to increase the chances of getting a positive response.
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="outline-secondary" onClick={handleCloseNewRequestModal}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" aria-label="Send recommendation request">
                <Envelope className="me-2" size={16} />
                Send Request
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Requests;