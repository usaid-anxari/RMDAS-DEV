import React, { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import Dropdown from "react-bootstrap/Dropdown";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Alert from "react-bootstrap/Alert";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";
import {
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Plus,
  ThreeDotsVertical,
  Envelope,
  Trash,
  Pencil,
  ArrowRepeat,
  Search,
  Filter,
  Copy,
  CheckCircleFill,
} from "react-bootstrap-icons";
import useAxios from "../../api/axiosClient";
import { useAuth0 } from "@auth0/auth0-react";

// Configure axios base URL
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: { bg: "warning", text: "Pending", icon: Clock },
    completed: { bg: "success", text: "Completed", icon: CheckCircle },
    expired: { bg: "danger", text: "Expired", icon: XCircle },
    declined: { bg: "danger", text: "Declined", icon: XCircle },
    draft: { bg: "secondary", text: "Draft", icon: Pencil },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const IconComponent = config.icon;

  return (
    <Badge bg={config.bg} className="d-flex align-items-center gap-1">
      <IconComponent size={12} />
      {config.text}
    </Badge>
  );
};

const RecommendationRequests = () => {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const api = useAxios();
  const [accessToken, setToken] = useState(null);

  useEffect(() => {
    const getToken = async () => {
      if (isAuthenticated) {
        try {
          const accessToken = await getAccessTokenSilently({
            authorizationParams: {
              audience: "https://myapp.api",
              scope: "openid profile email",
            },
          });

          setToken(accessToken);
          console.log("🔑 Access Token Retrieved:", accessToken);
          console.log("Token set in state:", accessToken ? "Yes" : "No");

          // Optional: Decode to see payload
          const base64Url = accessToken.split(".")[1];
          const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
          const payload = JSON.parse(window.atob(base64));
          console.log("📦 Token Payload:", payload);
        } catch (error) {
          console.error("❌ Error getting token:", error);
        }
      }
    };

    getToken();
  }, [isAuthenticated, getAccessTokenSilently]);

  // State management
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [copiedToken, setCopiedToken] = useState(null);

  // Form state for new request
  const [newRequest, setNewRequest] = useState({
    recommenderEmail: "",
    recommenderName: "",
    recommenderCompany: "",
    relationship: "professor",
    personalMessage: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const relationshipOptions = [
    { value: "professor", label: "Professor" },
    { value: "mentor", label: "Mentor" },
    { value: "colleague", label: "Colleague" },
    { value: "manager", label: "Manager" },
    { value: "supervisor", label: "Supervisor" },
    { value: "other", label: "Other" },
  ];

  useEffect(() => {
    if (accessToken) {
      fetchInvitations();
    }
  }, [accessToken]);

  // ai integration

  const handleAIImprove = async () => {
    try {
      setFormLoading(true);
      const response = await api.post(`${API_URL}/api/ai/improve-message`, {
        message: newRequest.personalMessage,
      });
      setNewRequest({
        ...newRequest,
        personalMessage: response.data.improvedText,
      });
    } catch (err) {
      console.error(err);
      alert("AI failed to improve the message.");
    } finally {
      setFormLoading(false);
    }
  };

  const fetchInvitations = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/api/invitations/all");
      const transformedData = response.data.data.map((inv) => ({
        id: inv.id,
        name: inv.recommenderName,
        email: inv.recommenderEmail,
        position:
          inv.relationship.charAt(0).toUpperCase() + inv.relationship.slice(1),
        date: inv.createdAt,
        status: inv.status,
        relationship:
          inv.relationship.charAt(0).toUpperCase() + inv.relationship.slice(1),
        deadline: inv.expiresAt,
        message: inv.personalMessage || "No personal message provided.",
        token: inv.token,
        inviteLink: inv.inviteLink,
      }));
      setRequests(transformedData);
    } catch (err) {
      console.error("Error fetching invitations:", err);
      setError(err.response?.data?.message || "Failed to load invitations");
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    if (!newRequest.recommenderEmail) {
      setFormError("Email is required");
      return false;
    }
    if (!newRequest.recommenderName) {
      setFormError("Name is required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newRequest.recommenderEmail)) {
      setFormError("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setFormLoading(true);
    setFormError("");
    setFormSuccess("");

    try {
      await api.post("/api/invitations/send", newRequest);
      setFormSuccess("Invitation sent successfully!");
      setNewRequest({
        recommenderEmail: "",
        recommenderName: "",
        recommenderCompany: "",
        relationship: "professor",
        personalMessage: "",
      });
      await fetchInvitations();
      setTimeout(() => {
        setShowNewRequestModal(false);
        setFormSuccess("");
      }, 1500);
    } catch (err) {
      console.error("Error creating invitation:", err);
      const errorMessage =
        err.response?.data?.message || "Failed to send invitation";
      setFormError(errorMessage);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteRequest = async () => {
    try {
      await api.delete(`/api/invitations/${selectedRequest.id}`); // ✅ replaced axios.delete
      await fetchInvitations();
      setShowDeleteModal(false);
      setSelectedRequest(null);
    } catch (err) {
      console.error("Error deleting invitation:", err);
      alert(err.response?.data?.message || "Failed to delete invitation");
    }
  };

  const copyInviteLink = (link, token) => {
    navigator.clipboard.writeText(link);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  // Resend request (placeholder - implement email resend if needed)
  const handleResendRequest = (request) => {
    alert(`Resending request to ${request.name} at ${request.email}`);
    // TODO: Implement API endpoint for resending emails
  };

  // Filter and sort requests
  const filteredRequests = requests
    .filter((request) => {
      const matchesSearch =
        request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.relationship.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || request.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date) - new Date(a.date);
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

  // View request details
  const viewRequestDetails = (request) => {
    setSelectedRequest(request);
    setShowDetailModal(true);
  };

  // Get status counts for filtering
  const statusCounts = {
    all: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    completed: requests.filter((r) => r.status === "completed").length,
    expired: requests.filter((r) => r.status === "expired").length,
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Loading state
  if (loading) {
    return (
      <Card className="h-100">
        <Card.Body className="d-flex justify-content-center align-items-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </Card.Body>
      </Card>
    );
  }

  return (
    <>
      <Card className="h-100">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Recommendation Requests</h5>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowNewRequestModal(true)}>
            <Plus size={16} className="me-1" />
            New Request
          </Button>
        </Card.Header>

        <Card.Body className="p-0">
          {/* Error Alert */}
          {error && (
            <Alert
              variant="danger"
              dismissible
              onClose={() => setError("")}
              className="m-3">
              {error}
            </Alert>
          )}

          {/* Filters and Search */}
          <div className="p-3 border-bottom bg-light">
            <div className="row g-2">
              <div className="col-md-6">
                <div className="input-group">
                  <span className="input-group-text">
                    <Search size={14} />
                  </span>
                  <Form.Control
                    type="text"
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <Form.Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="all">All Status ({statusCounts.all})</option>
                  <option value="pending">
                    Pending ({statusCounts.pending})
                  </option>
                  <option value="completed">
                    Completed ({statusCounts.completed})
                  </option>
                  <option value="expired">
                    Expired ({statusCounts.expired})
                  </option>
                </Form.Select>
              </div>
              <div className="col-md-3">
                <Form.Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}>
                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                </Form.Select>
              </div>
            </div>
          </div>

          {/* Requests Table */}
          <div className="table-responsive">
            <Table hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>Recipient</th>
                  <th>Relationship</th>
                  <th>Date Requested</th>
                  <th>Expires</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.length > 0 ? (
                  filteredRequests.map((request) => (
                    <tr key={request.id}>
                      <td>
                        <div>
                          <div className="fw-semibold">{request.name}</div>
                          <small className="text-muted">{request.email}</small>
                        </div>
                      </td>
                      <td>
                        <span className="text-capitalize">
                          {request.relationship}
                        </span>
                      </td>
                      <td>{formatDate(request.date)}</td>
                      <td>
                        {new Date(request.deadline) > new Date() ? (
                          <span className="text-success">
                            {formatDate(request.deadline)}
                          </span>
                        ) : (
                          <span className="text-danger">
                            {formatDate(request.deadline)}
                          </span>
                        )}
                      </td>
                      <td>
                        <StatusBadge status={request.status} />
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => viewRequestDetails(request)}
                            title="View details">
                            <Eye size={14} />
                          </Button>

                          {request.inviteLink && (
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              onClick={() =>
                                copyInviteLink(
                                  request.inviteLink,
                                  request.token
                                )
                              }
                              title="Copy invite link">
                              {copiedToken === request.token ? (
                                <CheckCircleFill
                                  size={14}
                                  className="text-success"
                                />
                              ) : (
                                <Copy size={14} />
                              )}
                            </Button>
                          )}

                          <Dropdown>
                            <Dropdown.Toggle
                              variant="outline-secondary"
                              size="sm">
                              <ThreeDotsVertical size={14} />
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                              {request.status === "pending" && (
                                <Dropdown.Item
                                  onClick={() => handleResendRequest(request)}>
                                  <ArrowRepeat size={14} className="me-2" />
                                  Resend Request
                                </Dropdown.Item>
                              )}
                              <Dropdown.Item
                                onClick={() => viewRequestDetails(request)}>
                                <Eye size={14} className="me-2" />
                                View Details
                              </Dropdown.Item>
                              <Dropdown.Divider />
                              <Dropdown.Item
                                className="text-danger"
                                onClick={() => {
                                  setSelectedRequest(request);
                                  setShowDeleteModal(true);
                                }}>
                                <Trash size={14} className="me-2" />
                                Delete Request
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-5">
                      <div className="text-muted">
                        <Envelope size={48} className="mb-3" />
                        <p className="mb-3">No requests found</p>
                        <Button
                          variant="primary"
                          onClick={() => setShowNewRequestModal(true)}>
                          <Plus size={16} className="me-1" />
                          Create Your First Request
                        </Button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>

        {filteredRequests.length > 0 && (
          <Card.Footer className="d-flex justify-content-between align-items-center">
            <small className="text-muted">
              Showing {filteredRequests.length} of {requests.length} requests
            </small>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
              }}>
              <Filter size={14} className="me-1" />
              Clear Filters
            </Button>
          </Card.Footer>
        )}
      </Card>

      {/* Request Detail Modal */}
      <Modal
        show={showDetailModal}
        onHide={() => setShowDetailModal(false)}
        size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Request Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRequest && (
            <div>
              <div className="d-flex align-items-start mb-4">
                <div className="flex-grow-1">
                  <h5 className="mb-1">{selectedRequest.name}</h5>
                  <p className="text-muted mb-1">{selectedRequest.email}</p>
                  <p className="text-muted mb-0 text-capitalize">
                    {selectedRequest.relationship}
                  </p>
                </div>
                <StatusBadge status={selectedRequest.status} />
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <strong>Date Requested:</strong>
                  <p>{formatDate(selectedRequest.date)}</p>
                </div>
                <div className="col-md-6">
                  <strong>Expires:</strong>
                  <p
                    className={
                      new Date(selectedRequest.deadline) > new Date()
                        ? "text-success"
                        : "text-danger"
                    }>
                    {formatDate(selectedRequest.deadline)}
                  </p>
                </div>
              </div>

              <div className="mb-3">
                <strong>Personal Message:</strong>
                <div className="border rounded p-3 bg-light mt-2">
                  {selectedRequest.message}
                </div>
              </div>

              {selectedRequest.inviteLink && (
                <div className="mb-3">
                  <strong>Invite Link:</strong>
                  <div className="input-group mt-2">
                    <Form.Control
                      type="text"
                      value={selectedRequest.inviteLink}
                      readOnly
                    />
                    <Button
                      variant="outline-secondary"
                      onClick={() =>
                        copyInviteLink(
                          selectedRequest.inviteLink,
                          selectedRequest.token
                        )
                      }>
                      {copiedToken === selectedRequest.token ? (
                        <>
                          <CheckCircleFill size={14} className="me-1" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={14} className="me-1" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {selectedRequest.status === "pending" && (
                <div className="d-flex gap-2 mt-4">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleResendRequest(selectedRequest)}>
                    <ArrowRepeat size={14} className="me-1" />
                    Resend Invitation
                  </Button>
                </div>
              )}
            </div>
          )}
        </Modal.Body>
      </Modal>

      {/* New Request Modal */}
      <Modal
        show={showNewRequestModal}
        onHide={() => {
          setShowNewRequestModal(false);
          setFormError("");
          setFormSuccess("");
        }}
        size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Request a Recommendation</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreateRequest}>
          <Modal.Body>
            {formError && (
              <Alert
                variant="danger"
                dismissible
                onClose={() => setFormError("")}>
                {formError}
              </Alert>
            )}

            {formSuccess && (
              <Alert
                variant="success"
                dismissible
                onClose={() => setFormSuccess("")}>
                {formSuccess}
              </Alert>
            )}

            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Recommender's Email <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    value={newRequest.recommenderEmail}
                    onChange={(e) =>
                      setNewRequest({
                        ...newRequest,
                        recommenderEmail: e.target.value,
                      })
                    }
                    required
                    disabled={formLoading}
                    placeholder="dr.khan@fast.edu.pk"
                  />
                  <Form.Text className="text-muted">
                    We'll send an invitation email to this address
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Recommender's Name <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    value={newRequest.recommenderName}
                    onChange={(e) =>
                      setNewRequest({
                        ...newRequest,
                        recommenderName: e.target.value,
                      })
                    }
                    required
                    disabled={formLoading}
                    placeholder="Dr. Muhammad Khan"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Company/Organization</Form.Label>
                  <Form.Control
                    type="text"
                    value={newRequest.recommenderCompany}
                    onChange={(e) =>
                      setNewRequest({
                        ...newRequest,
                        recommenderCompany: e.target.value,
                      })
                    }
                    disabled={formLoading}
                    placeholder="FAST University"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Relationship <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select
                    value={newRequest.relationship}
                    onChange={(e) =>
                      setNewRequest({
                        ...newRequest,
                        relationship: e.target.value,
                      })
                    }
                    disabled={formLoading}>
                    {relationshipOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Text className="text-muted">
                    How does this person know you?
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <Form.Label>Personal Message (Optional)</Form.Label>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={handleAIImprove}
                  disabled={formLoading || !newRequest.personalMessage.trim()}>
                  {formLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-1"
                        role="status"
                        aria-hidden="true"></span>
                      Improving...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-magic me-1"></i> Improve with AI
                    </>
                  )}
                </Button>
              </div>

              <Form.Control
                as="textarea"
                rows={4}
                value={newRequest.personalMessage}
                onChange={(e) =>
                  setNewRequest({
                    ...newRequest,
                    personalMessage: e.target.value,
                  })
                }
                disabled={formLoading}
                placeholder="Dear Dr. Khan, I hope you're doing well. I'm applying for..."
                maxLength={1000}
              />
              <Form.Text className="text-muted">
                {newRequest.personalMessage.length}/1000 characters
              </Form.Text>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => {
                setShowNewRequestModal(false);
                setFormError("");
                setFormSuccess("");
              }}
              disabled={formLoading}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" disabled={formLoading}>
              {formLoading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Sending...
                </>
              ) : (
                <>
                  <Envelope size={16} className="me-1" />
                  Send Invitation
                </>
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="warning">
            Are you sure you want to delete the request to{" "}
            <strong>{selectedRequest?.name}</strong>? This action cannot be
            undone.
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="outline-secondary"
            onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteRequest}>
            <Trash size={14} className="me-1" />
            Delete Request
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default RecommendationRequests;
