import React, { useState, useRef, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Table,
  Form,
  Dropdown,
  Badge,
  Modal,
  Spinner,
} from "react-bootstrap";
import {
  Download,
  Eye,
  ThreeDotsVertical,
  Trash,
  Share,
  ArrowRepeat,
  FileText,
  Calendar,
  Building,
  Envelope,
  CheckCircle,
  Clock,
  XCircle,
} from "react-bootstrap-icons";
import jsPDF from "jspdf";
import DashboardLayout from "../components/dashboards/DashboardLayout";
import useAxios from "../api/axiosClient";
import { useToast } from "../contexts/ToastContext";
import ProfileImg from "../assets/images/profile.jpg";

const Inbox = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [timeFilter, setTimeFilter] = useState("3 Months");
  const [showModal, setShowModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState([]);
  const modalRef = useRef(null);
  const api = useAxios();
  const { showSuccess, showError } = useToast();

  // Fetch recommendations on component mount
  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/recommendations/my-recommendations');
      if (response.data.success) {
        setDocuments(response.data.data);
      } else {
        showError('Failed to load recommendations');
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      showError('Failed to load recommendations');
    } finally {
      setLoading(false);
    }
  };

  // Calculate overview stats from real data
  const overviewStats = [
    { 
      title: "Total Recommendations", 
      count: documents.length, 
      icon: FileText, 
      color: "primary" 
    },
    { 
      title: "Completed", 
      count: documents.filter(doc => doc.status === 'completed').length, 
      icon: CheckCircle, 
      color: "success" 
    },
    { 
      title: "Pending", 
      count: documents.filter(doc => doc.status === 'pending').length, 
      icon: Clock, 
      color: "warning" 
    },
    { 
      title: "This Month", 
      count: documents.filter(doc => {
        const docDate = new Date(doc.submittedAt || doc.createdAt);
        const now = new Date();
        return docDate.getMonth() === now.getMonth() && docDate.getFullYear() === now.getFullYear();
      }).length, 
      icon: Calendar, 
      color: "info" 
    },
  ];

  // search
  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.recommender.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { variant: "success", icon: CheckCircle, text: "Completed" },
      pending: { variant: "warning", icon: Clock, text: "Pending" },
      "in-progress": { variant: "info", icon: ArrowRepeat, text: "In Progress" },
      rejected: { variant: "danger", icon: XCircle, text: "Rejected" },
    };

    const config = statusConfig[status] || statusConfig.pending;
    const IconComponent = config.icon;

    return (
      <Badge bg={config.variant} className="d-flex align-items-center gap-1">
        <IconComponent size={12} />
        {config.text}
      </Badge>
    );
  };

  const generatePDF = async (document) => {
    setIsGeneratingPDF(true);
    try {
      const pdf = new jsPDF();
      
      // Add header
      pdf.setFontSize(20);
      pdf.setFont(undefined, 'bold');
      pdf.text('Recommendation Letter', 20, 30);
      
      // Add document details
      pdf.setFontSize(12);
      pdf.setFont(undefined, 'normal');
      pdf.text(`Recommender: ${document.recommender}`, 20, 50);
      pdf.text(`Company: ${document.company}`, 20, 60);
      pdf.text(`Date: ${document.date}`, 20, 70);
      pdf.text(`Status: ${document.status}`, 20, 80);
      
      // Add separator line
      pdf.line(20, 90, 190, 90);
      
      // Add recommendation content
      pdf.setFontSize(11);
      const content = document.content || `Dear Hiring Manager,

I am writing to provide my highest recommendation for the candidate applying for a position at your company. Having worked closely with them, I can confidently attest to their exceptional skills, work ethic, and professional demeanor.

Sincerely,
${document.recommender}
${document.company}`;

      const lines = pdf.splitTextToSize(content, 170);
      let yPosition = 100;
      pdf.text(lines, 20, yPosition);
      
      // Add signature section
      yPosition += (lines.length * 4) + 30;
      
      // Add "Sincerely" if not already in content
      if (!content.toLowerCase().includes('sincerely')) {
        pdf.setFontSize(11);
        pdf.setFont(undefined, 'normal');
        pdf.text('Sincerely,', 20, yPosition);
        yPosition += 15;
      }
      
      // Add signature if available
      if (document.signatureType !== 'none' && document.signatureData) {
        if (document.signatureType === 'drawn') {
          try {
            // Add signature image
            pdf.addImage(document.signatureData, 'PNG', 20, yPosition, 80, 30);
            yPosition += 35;
          } catch (e) {
            console.error('Failed to add signature image:', e);
            pdf.setFont(undefined, 'italic');
            pdf.text('[Digital Signature]', 20, yPosition);
            yPosition += 15;
          }
        } else if (document.signatureType === 'typed') {
          pdf.setFont(undefined, 'italic');
          pdf.setFontSize(14);
          pdf.text(document.signatureData, 20, yPosition);
          yPosition += 15;
        }
      } else {
        // Add space for manual signature
        pdf.line(20, yPosition + 10, 120, yPosition + 10);
        yPosition += 25;
      }
      
      // Add recommender name and title
      pdf.setFont(undefined, 'bold');
      pdf.setFontSize(11);
      pdf.text(document.recommender, 20, yPosition);
      yPosition += 10;
      
      if (document.company) {
        pdf.setFont(undefined, 'normal');
        pdf.text(document.company, 20, yPosition);
      }
      
      // Save the PDF
      pdf.save(`recommendation-${document.recommender.replace(/\s+/g, '-').toLowerCase()}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleView = (document) => {
    setSelectedDocument(document);
    setShowModal(true);
  };

  const handleDownload = (document) => {
    generatePDF(document);
  };

  const handleShare = (document) => {
    if (navigator.share) {
      navigator.share({
        title: `Recommendation from ${document.recommender}`,
        text: `Job recommendation from ${document.recommender} at ${document.company}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`Job recommendation from ${document.recommender} at ${document.company}`);
      alert('Link copied to clipboard!');
    }
  };

  const handleMoveToTrash = (documentId) => {
    // Implementation for moving to trash
    console.log('Moving document to trash:', documentId);
    alert('Document moved to trash');
  };

  const handleInviteAgain = (document) => {
    // Implementation for sending invite again
    console.log('Sending invite again to:', document.recommender);
    alert(`Invite sent again to ${document.recommender}`);
  };

  return (
    <>
    <DashboardLayout>
            <Container fluid className="inbox-container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">Overview</h2>
        <Button 
          variant="outline-primary" 
          size="sm"
          onClick={fetchRecommendations}
          disabled={loading}
        >
          {loading ? (
            <Spinner size="sm" className="me-2" />
          ) : (
            <ArrowRepeat className="me-2" size={16} />
          )}
          Update
        </Button>
      </div>

      {/* Overview Stats Cards */}
      <Row className="mb-4">
        {overviewStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Col lg={3} md={6} className="mb-3" key={index}>
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="d-flex align-items-center">
                  <div className={`bg-${stat.color} bg-opacity-10 rounded-3 p-3 me-3`}>
                    <IconComponent className={`text-${stat.color}`} size={24} />
                  </div>
                  <div>
                    <h6 className="text-muted mb-1">{stat.title}</h6>
                    <h3 className="fw-bold mb-0">{stat.count}</h3>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* All Inbox Section */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="fw-bold mb-0 text-uppercase text-muted">All Inbox</h5>
            <div className="d-flex gap-2">
              <Form.Control
                type="search"
                placeholder="Search Document"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: "250px" }}
                className="border-0 bg-light"
              />
              <Dropdown>
                <Dropdown.Toggle variant="outline-secondary" size="sm">
                  {timeFilter}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => setTimeFilter("1 Month")}>1 Month</Dropdown.Item>
                  <Dropdown.Item onClick={() => setTimeFilter("3 Months")}>3 Months</Dropdown.Item>
                  <Dropdown.Item onClick={() => setTimeFilter("6 Months")}>6 Months</Dropdown.Item>
                  <Dropdown.Item onClick={() => setTimeFilter("1 Year")}>1 Year</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>
        </Card.Header>

        <Card.Body className="p-0">
          {loading ? (
            <div className="d-flex justify-content-center align-items-center py-5">
              <Spinner animation="border" variant="primary" />
              <span className="ms-2">Loading recommendations...</span>
            </div>
          ) : documents.length === 0 ? (
            <div className="text-center py-5">
              <FileText size={48} className="text-muted mb-3" />
              <h5 className="text-muted">No Recommendations Yet</h5>
              <p className="text-muted">Your received recommendations will appear here.</p>
            </div>
          ) : (
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="border-0 px-4 py-3">Document Name</th>
                  <th className="border-0 px-4 py-3">Recommender</th>
                  <th className="border-0 px-4 py-3">Company</th>
                  <th className="border-0 px-4 py-3">Date</th>
                  <th className="border-0 px-4 py-3">Status</th>
                  <th className="border-0 px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map((document) => (
                  <tr key={document.id}>
                    <td className="px-4 py-3">
                      <div className="d-flex align-items-center">
                        <FileText className="text-primary me-2" size={20} />
                        <span className="fw-medium">{document.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="d-flex align-items-center">
                        <img
                          src={ProfileImg}
                          alt={document.recommender}
                          width="32"
                          height="32"
                          className="rounded-circle me-2"
                        />
                        <div>
                          <div>{document.recommender}</div>
                          {document.recommenderEmail && (
                            <small className="text-muted">{document.recommenderEmail}</small>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{document.company}</td>
                    <td className="px-4 py-3">
                      <div className="d-flex align-items-center text-muted">
                        <Calendar className="me-1" size={14} />
                        {document.date}
                      </div>
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(document.status)}</td>
                    <td className="px-4 py-3">
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleView(document)}
                          title="View"
                        >
                          <Eye size={14} />
                        </Button>
                        {document.status === 'completed' && (
                          <Button
                            variant="outline-success"
                            size="sm"
                            onClick={() => handleDownload(document)}
                            disabled={isGeneratingPDF}
                            title="Download PDF"
                          >
                            {isGeneratingPDF ? <Spinner size="sm" /> : <Download size={14} />}
                          </Button>
                        )}
                        <Dropdown>
                          <Dropdown.Toggle variant="outline-secondary" size="sm">
                            <ThreeDotsVertical size={14} />
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item onClick={() => handleShare(document)}>
                              <Share className="me-2" size={14} />
                              Share File
                            </Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item 
                              onClick={() => handleMoveToTrash(document.id)}
                              className="text-danger"
                            >
                              <Trash className="me-2" size={14} />
                              Move to Trash
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* View Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Recommendation Letter Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body ref={modalRef}>
          {selectedDocument && (
            <div className="recommendation-content p-4">
              <div className="text-center mb-4">
                <h3 className="fw-bold">Job Recommendation Letter</h3>
                <hr />
              </div>
              
              <div className="mb-4">
                <Row>
                  <Col sm={6}>
                    <strong>From:</strong> {selectedDocument.recommender}<br />
                    <strong>Company:</strong> {selectedDocument.company}
                  </Col>
                  <Col sm={6}>
                    <strong>Date:</strong> {selectedDocument.date}<br />
                    <strong>Status:</strong> {getStatusBadge(selectedDocument.status)}
                  </Col>
                </Row>
              </div>

              <div className="recommendation-text">
                <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                  {selectedDocument.content || 'No content available.'}
                </div>
                {selectedDocument.signatureType !== 'none' && selectedDocument.signatureData && (
                  <div className="mt-4">
                    <hr />
                    <div className="signature-section">
                      <strong>Digital Signature:</strong>
                      {selectedDocument.signatureType === 'drawn' ? (
                        <div className="mt-2">
                          <img 
                            src={selectedDocument.signatureData} 
                            alt="Digital Signature" 
                            style={{ maxWidth: '200px', maxHeight: '100px', border: '1px solid #ddd', padding: '5px' }}
                          />
                        </div>
                      ) : (
                        <div className="mt-2 p-2 bg-light border rounded">
                          <em>{selectedDocument.signatureData}</em>
                        </div>
                      )}
                      <p className="mt-2 mb-0">
                        <strong>Signed by:</strong> {selectedDocument.recommender}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={() => handleDownload(selectedDocument)}
            disabled={isGeneratingPDF}
          >
            {isGeneratingPDF ? (
              <>
                <Spinner size="sm" className="me-2" />
                Generating...
              </>
            ) : (
              <>
                <Download className="me-2" size={16} />
                Download PDF
              </>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
    </DashboardLayout>
    </>
  );
};

export default Inbox;