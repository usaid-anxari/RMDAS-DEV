import React, { useRef, useState } from "react";
import DashboardLayout from "../components/dashboards/DashboardLayout";
import { Card, Table, Badge, Button, Row, Col, Dropdown, Modal, Form } from "react-bootstrap";
import { Download, Eye, Share, Link45deg, Envelope, FilePdf } from "react-bootstrap-icons";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Recommendations = () => {
  const recommendations = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      date: "2023-10-15",
      rating: 5,
      status: "active",
      content:
        "I had the pleasure of working with this candidate for over two years at TechCorp. They demonstrated exceptional problem-solving skills and consistently delivered high-quality work ahead of deadlines. Their ability to communicate complex technical concepts to non-technical stakeholders was particularly impressive. I would highly recommend them for any senior development role.",
      position: "Senior Software Engineer",
      relationship: "Direct Manager",
    },
    {
      id: 2,
      name: "Prof. Michael Chen",
      date: "2023-10-10",
      rating: 4,
      status: "active",
      content:
        "This student was one of the top performers in my Advanced Algorithms course. They not only excelled in theoretical concepts but also demonstrated practical application in their projects. Their research paper on machine learning optimization was published in our department journal. I'm confident they will succeed in any technical role they pursue.",
      position: "Professor of Computer Science",
      relationship: "University Professor",
    },
    {
      id: 3,
      name: "Manager Alex Rodriguez",
      date: "2023-09-28",
      rating: 5,
      status: "active",
      content:
        "During our time together at FinanceApp, this individual showed remarkable leadership skills while managing our mobile development team. They implemented processes that improved our deployment frequency by 40% and reduced critical bugs by 60%. Their technical expertise and people skills make them an ideal candidate for leadership positions.",
      position: "Product Development Manager",
      relationship: "Former Colleague",
    },
    {
      id: 4,
      name: "Dr. Emily Watson",
      date: "2023-09-15",
      rating: 4,
      status: "archived",
      content:
        "I collaborated with this candidate on several research projects focused on AI ethics. They brought valuable insights to our team and showed exceptional ethical reasoning abilities. Their contribution to our published paper on responsible AI was significant. I would be happy to work with them again on future projects.",
      position: "Research Director",
      relationship: "Research Collaborator",
    },
  ];

  const tableRef = useRef();
  const [downloading, setDownloading] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [shareEmail, setShareEmail] = useState("");
  const [shareMessage, setShareMessage] = useState("I'd like to share this recommendation with you.");
  const [copiedLink, setCopiedLink] = useState(false);

  // Calculate summary statistics
  const totalRecommendations = recommendations.length;
  const averageRating =
    recommendations.reduce((sum, rec) => sum + rec.rating, 0) / totalRecommendations || 0;
  const sharedRecommendations = recommendations.filter((rec) => rec.status === "active").length;

  // View recommendation details
  const viewRecommendation = (recommendation) => {
    setSelectedRecommendation(recommendation);
    setShowViewModal(true);
  };

  // Download single recommendation as PDF
  const downloadSinglePDF = async (recommendation) => {
    setDownloading(true);
    try {
      const element = document.createElement("div");
      element.style.width = "210mm"; // A4 width
      element.style.padding = "25mm";
      element.innerHTML = `
        <div style="font-family: 'Arial', sans-serif; line-height: 1.6;">
          <h2 style="text-align: center; color: #2c3e50; margin-bottom: 5px;">Recommendation Letter</h2>
          <p style="text-align: center; color: #7f8c8d; margin-bottom: 25px;">
            ${new Date(recommendation.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <div style="margin: 20px 0;">
            <p style="font-size: 15px;"><strong>To Whom It May Concern:</strong></p>
            <p style="font-size: 15px; text-align: justify;">
              ${recommendation.content}
            </p>
          </div>
          <div style="margin-top: 40px;">
            <p>Sincerely,</p>
            <p style="font-size: 16px;"><strong>${recommendation.name}</strong></p>
            <p style="color: #7f8c8d; margin: 0;">${recommendation.position}</p>
            <p style="color: #7f8c8d; margin: 0;">Relationship: ${recommendation.relationship}</p>
          </div>
          <div style="margin-top: 50px; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">
            <p style="color: #95a5a6; font-size: 13px;">Generated via RecommendAs • ${new Date().toLocaleDateString()}</p>
          </div>
        </div>
      `;
      document.body.appendChild(element);

      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("portrait", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      if (pdfHeight > pdf.internal.pageSize.getHeight()) {
        // Handle multi-page content
        const scale = pdf.internal.pageSize.getHeight() / pdfHeight;
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth * scale, pdfHeight * scale);
      } else {
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      }
      pdf.save(`recommendation-from-${recommendation.name.replace(/\s+/g, "-").toLowerCase()}.pdf`);
      document.body.removeChild(element);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  // Download all recommendations as a single PDF
  const downloadAllPDF = async () => {
    setDownloading(true);
    try {
      const pdf = new jsPDF("portrait", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < recommendations.length; i++) {
        const recommendation = recommendations[i];
        const element = document.createElement("div");
        element.style.width = "210mm";
        element.style.padding = "25mm";
        element.innerHTML = `
          <div style="font-family: 'Arial', sans-serif; line-height: 1.6;">
            <h2 style="text-align: center; color: #2c3e50; margin-bottom: 5px;">Recommendation Letter</h2>
            <p style="text-align: center; color: #7f8c8d; margin-bottom: 25px;">
              ${new Date(recommendation.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <div style="margin: 20px 0;">
              <p style="font-size: 15px;"><strong>To Whom It May Concern:</strong></p>
              <p style="font-size: 15px; text-align: justify;">
                ${recommendation.content}
              </p>
            </div>
            <div style="margin-top: 40px;">
              <p>Sincerely,</p>
              <p style="font-size: 16px;"><strong>${recommendation.name}</strong></p>
              <p style="color: #7f8c8d; margin: 0;">${recommendation.position}</p>
              <p style="color: #7f8c8d; margin: 0;">Relationship: ${recommendation.relationship}</p>
            </div>
            <div style="margin-top: 50px; border-top: 1px solid #eee; padding-top: 15px; text-align: center;">
              <p style="color: #95a5a6; font-size: 13px;">Generated via RecommendAs • ${new Date().toLocaleDateString()}</p>
            </div>
          </div>
        `;
        document.body.appendChild(element);

        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
        const imgData = canvas.toDataURL("image/png");
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        if (i > 0) {
          pdf.addPage();
        }

        if (pdfHeight > pageHeight) {
          const scale = pageHeight / pdfHeight;
          pdf.addImage(imgData, "PNG", 0, 0, pdfWidth * scale, pdfHeight * scale);
        } else {
          pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        }
        document.body.removeChild(element);
      }

      pdf.save("my-recommendations-portfolio.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  // Download the table as PDF
  const downloadTablePDF = async () => {
    setDownloading(true);
    try {
      const input = tableRef.current;
      const canvas = await html2canvas(input, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("recommendations-overview.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  // Share recommendation
  const shareRecommendation = (recommendation) => {
    setSelectedRecommendation(recommendation);
    setShowShareModal(true);
  };

  // Handle email sharing
  const handleShareViaEmail = () => {
    // Mock email API call (replace with actual backend API integration)
    console.log(`Sharing recommendation with ${shareEmail}: ${shareMessage}`);
    alert(`Recommendation shared with ${shareEmail}`);
    setShowShareModal(false);
    setShareEmail("");
    setShareMessage("I'd like to share this recommendation with you.");
  };

  // Copy shareable link to clipboard
  const copyShareableLink = () => {
    const link = `${window.location.origin}/recommendation/${selectedRecommendation.id}`;
    navigator.clipboard.writeText(link).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  // Reset modal states
  const handleCloseViewModal = () => {
    setShowViewModal(false);
    setSelectedRecommendation(null);
  };

  const handleCloseShareModal = () => {
    setShowShareModal(false);
    setSelectedRecommendation(null);
    setShareEmail("");
    setShareMessage("I'd like to share this recommendation with you.");
    setCopiedLink(false);
  };

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="mb-1">My Recommendations</h2>
            <p className="text-muted">View and manage your received recommendations</p>
          </div>
          <Dropdown>
            <Dropdown.Toggle variant="primary" disabled={downloading} aria-label="Export options">
              <Download size={20} className="me-2" />
              {downloading ? "Generating..." : "Export Options"}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={downloadAllPDF} aria-label="Export all as PDF">
                <FilePdf className="me-2" /> Export All as PDF
              </Dropdown.Item>
              <Dropdown.Item onClick={downloadTablePDF} aria-label="Export table as PDF">
                <FilePdf className="me-2" /> Export Table as PDF
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        <Row>
          <Col lg={12}>
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">All Recommendations</h5>
                <Badge bg="primary">{totalRecommendations} recommendations</Badge>
              </Card.Header>
              <Card.Body className="p-0">
                <Table responsive hover className="mb-0" ref={tableRef}>
                  <thead>
                    <tr>
                      <th>Recommender</th>
                      <th>Date Received</th>
                      <th>Rating</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recommendations.map((rec) => (
                      <tr key={rec.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img
                              src="/images/avatar-placeholder.png"
                              alt={`Avatar of ${rec.name}`}
                              width="32"
                              height="32"
                              className="rounded-circle me-2"
                              onError={(e) => (e.target.src = "https://via.placeholder.com/32")} // Fallback image
                            />
                            {rec.name}
                          </div>
                        </td>
                        <td>{new Date(rec.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</td>
                        <td>
                          {Array.from({ length: 5 }, (_, i) => (
                            <span key={i} className={i < rec.rating ? "text-warning" : "text-muted"} aria-label={`${rec.rating} out of 5 stars`}>
                              ★
                            </span>
                          ))}
                        </td>
                        <td>
                          <Badge bg={rec.status === "active" ? "success" : "secondary"}>
                            {rec.status}
                          </Badge>
                        </td>
                        <td>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            className="me-2"
                            onClick={() => viewRecommendation(rec)}
                            title="View recommendation details"
                            aria-label={`View recommendation from ${rec.name}`}
                          >
                            <Eye size={16} />
                          </Button>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            className="me-2"
                            onClick={() => downloadSinglePDF(rec)}
                            disabled={downloading}
                            title="Download recommendation as PDF"
                            aria-label={`Download recommendation from ${rec.name} as PDF`}
                          >
                            <Download size={16} />
                          </Button>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => shareRecommendation(rec)}
                            title="Share recommendation"
                            aria-label={`Share recommendation from ${rec.name}`}
                          >
                            <Share size={16} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col lg={4}>
            <Card className="text-center">
              <Card.Body>
                <h3>{totalRecommendations}</h3>
                <p className="text-muted">Total Recommendations</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4}>
            <Card className="text-center">
              <Card.Body>
                <h3>{averageRating.toFixed(1)}</h3>
                <p className="text-muted">Average Rating</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4}>
            <Card className="text-center">
              <Card.Body>
                <h3>{sharedRecommendations}</h3>
                <p className="text-muted">Active Recommendations</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* View Recommendation Modal */}
        <Modal show={showViewModal} onHide={handleCloseViewModal} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Recommendation from {selectedRecommendation?.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedRecommendation && (
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <strong>Date:</strong>{" "}
                    {new Date(selectedRecommendation.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <Badge bg={selectedRecommendation.status === "active" ? "success" : "secondary"}>
                    {selectedRecommendation.status}
                  </Badge>
                </div>
                <div className="mb-3">
                  <strong>Position:</strong> {selectedRecommendation.position}
                </div>
                <div className="mb-3">
                  <strong>Relationship:</strong> {selectedRecommendation.relationship}
                </div>
                <div className="mb-3">
                  <strong>Rating:</strong>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={i < selectedRecommendation.rating ? "text-warning" : "text-muted"}
                      aria-label={`${selectedRecommendation.rating} out of 5 stars`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <div className="border-top pt-3">
                  <h6>Recommendation Content:</h6>
                  <p className="mt-2" style={{ lineHeight: "1.6" }}>
                    {selectedRecommendation.content}
                  </p>
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={handleCloseViewModal}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => downloadSinglePDF(selectedRecommendation)}
              disabled={downloading}
              aria-label={`Download recommendation from ${selectedRecommendation?.name} as PDF`}
            >
              <Download className="me-2" size={16} />
              Download as PDF
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Share Recommendation Modal */}
        <Modal show={showShareModal} onHide={handleCloseShareModal}>
          <Modal.Header closeButton>
            <Modal.Title>Share Recommendation</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedRecommendation && (
              <div>
                <p>
                  Share recommendation from <strong>{selectedRecommendation.name}</strong>
                </p>
                <div className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={shareEmail}
                    onChange={(e) => setShareEmail(e.target.value)}
                    aria-label="Recipient email"
                  />
                </div>
                <div className="mb-3">
                  <Form.Label>Message (optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={shareMessage}
                    onChange={(e) => setShareMessage(e.target.value)}
                    aria-label="Optional message"
                  />
                </div>
                <div className="mt-4">
                  <h6>Or share via link:</h6>
                  <div className="d-flex mt-2">
                    <Form.Control
                      type="text"
                      value={`${window.location.origin}/recommendation/${selectedRecommendation.id}`}
                      readOnly
                      aria-label="Shareable link"
                    />
                    <Button
                      variant="outline-primary"
                      className="ms-2"
                      onClick={copyShareableLink}
                      aria-label={copiedLink ? "Link copied" : "Copy shareable link"}
                    >
                      <Link45deg size={16} />
                      {copiedLink ? "Copied!" : "Copy"}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={handleCloseShareModal}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleShareViaEmail}
              disabled={!shareEmail}
              aria-label="Send recommendation via email"
            >
              <Envelope className="me-2" size={16} />
              Send Email
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Recommendations;