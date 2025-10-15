import React, { useState, useEffect } from "react";
import DashboardLayout from "../components/dashboards/DashboardLayout";
import { 
  Card, 
  Accordion, 
  Form, 
  Button, 
  Row, 
  Col, 
  Alert,
  Badge,
  InputGroup,
  Modal,
  Spinner,
  Tab,
  Tabs,
  ListGroup,
  Toast,
  ToastContainer
} from "react-bootstrap";
import { 
  Search, 
  QuestionCircle, 
  Envelope, 
  Telephone,
  Clock,
  Book,
  CameraVideo,
  FileText,
  ArrowRight,
  Star,
  Lightbulb,
  CheckCircle,
  Person,
  ChatDots,
  Journal,
  Download,
  Share,
  Heart,
  HeartFill,
  Bookmark,
  BookmarkFill
} from "react-bootstrap-icons";

const HelpCenter = () => {
  const [activeKey, setActiveKey] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedArticles, setSavedArticles] = useState([]);
  const [likedArticles, setLikedArticles] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [activeTab, setActiveTab] = useState("faq");
  
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    category: "general",
    priority: "normal"
  });

  // FAQ data
  const faqCategories = [
    {
      title: "Getting Started",
      icon: <Star className="text-warning" />,
      questions: [
        {
          question: "How do I create my first recommendation request?",
          answer: "To create your first recommendation request, go to the 'Requests' page and click the 'New Request' button. Fill in the recipient's information, add a personalized message, and set a deadline if needed. You can track the status of your request from the same page.",
          helpful: 42,
          notHelpful: 3
        },
        {
          question: "How do I set up my profile?",
          answer: "Navigate to your Profile page from the sidebar. Complete all sections including your personal information, professional details, and social links. A complete profile helps recommenders write better recommendations for you.",
          helpful: 38,
          notHelpful: 2
        },
        {
          question: "Can I import my contacts?",
          answer: "Currently, we don't support direct contact import. You'll need to manually enter the contact information for each recommendation request. We're working on adding contact import features in future updates.",
          helpful: 25,
          notHelpful: 5
        }
      ]
    },
    {
      title: "Managing Requests",
      icon: <Envelope className="text-primary" />,
      questions: [
        {
          question: "How do I resend a recommendation request?",
          answer: "Go to your Requests page, find the pending request, and click the 'Resend' button. You can also add a follow-up message to remind the recipient about your request.",
          helpful: 31,
          notHelpful: 1
        },
        {
          question: "Can I set deadlines for recommendations?",
          answer: "Yes, when creating or editing a request, you can set a deadline date. The system will automatically send reminders as the deadline approaches.",
          helpful: 29,
          notHelpful: 4
        },
        {
          question: "What happens if someone declines my request?",
          answer: "If a request is declined, you'll receive a notification. You can then choose to modify your request or ask someone else. We suggest providing more context to your request to increase acceptance rates.",
          helpful: 36,
          notHelpful: 2
        }
      ]
    },
    {
      title: "Recommendations",
      icon: <FileText className="text-success" />,
      questions: [
        {
          question: "How do I download my recommendations?",
          answer: "Go to the 'Recommendations' page and click the download icon next to any recommendation. You can also use the 'Export All' button to download all recommendations as a PDF portfolio.",
          helpful: 47,
          notHelpful: 1
        },
        {
          question: "Can I share recommendations with employers?",
          answer: "Yes, each recommendation has a 'Share' button that generates a unique link. You can send this link to employers or add it to your applications. You can control the visibility of each recommendation.",
          helpful: 39,
          notHelpful: 3
        },
        {
          question: "How do I thank someone for a recommendation?",
          answer: "From the Recommendations page, click on any completed recommendation and you'll find an option to send a thank you message to the recommender.",
          helpful: 28,
          notHelpful: 2
        }
      ]
    },
    {
      title: "Account & Billing",
      icon: <QuestionCircle className="text-info" />,
      questions: [
        {
          question: "How do I change my subscription plan?",
          answer: "Go to Settings → Billing & Plan. From there you can upgrade, downgrade, or change your payment method. Changes to your plan take effect immediately.",
          helpful: 33,
          notHelpful: 4
        },
        {
          question: "Can I cancel my subscription?",
          answer: "Yes, you can cancel your subscription at any time from the Billing page. After cancellation, you'll still have access to premium features until the end of your billing period.",
          helpful: 41,
          notHelpful: 5
        },
        {
          question: "How do I update my payment information?",
          answer: "Navigate to Settings → Billing & Plan and click on 'Payment Methods'. From there you can add, remove, or update your payment details.",
          helpful: 37,
          notHelpful: 1
        }
      ]
    }
  ];

  // Popular articles
  const popularArticles = [
    {
      id: 1,
      title: "How to write effective recommendation requests",
      category: "Best Practices",
      reads: "1.2K",
      likes: 89,
      excerpt: "Learn the best practices for crafting recommendation requests that get responses.",
      date: "2 days ago"
    },
    {
      id: 2,
      title: "Maximizing your recommendation success rate",
      category: "Tips",
      reads: "985",
      likes: 76,
      excerpt: "Increase your chances of getting quality recommendations with these proven strategies.",
      date: "1 week ago"
    },
    {
      id: 3,
      title: "Managing multiple recommendation deadlines",
      category: "Tutorial",
      reads: "756",
      likes: 63,
      excerpt: "Stay organized when managing multiple recommendation requests with our system.",
      date: "2 weeks ago"
    },
    {
      id: 4,
      title: "Troubleshooting common issues",
      category: "Help",
      reads: "642",
      likes: 54,
      excerpt: "Solutions to the most common problems users encounter with our platform.",
      date: "3 weeks ago"
    }
  ];

  // Contact categories
  const contactCategories = [
    { value: "general", label: "General Inquiry" },
    { value: "technical", label: "Technical Support" },
    { value: "billing", label: "Billing Question" },
    { value: "feature", label: "Feature Request" },
    { value: "bug", label: "Report a Bug" }
  ];

  // Priority levels
  const priorityLevels = [
    { value: "low", label: "Low" },
    { value: "normal", label: "Normal" },
    { value: "high", label: "High" },
    { value: "urgent", label: "Urgent" }
  ];

  // Filter FAQs based on search term
  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  // Handle contact form submission
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Contact form submitted:", contactForm);
      setShowAlert(true);
      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        category: "general",
        priority: "normal"
      });
      setShowContactModal(false);
      
      // Hide alert after 5 seconds
      setTimeout(() => setShowAlert(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setToastMessage("There was an error submitting your request. Please try again.");
      setShowToast(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Toggle article like
  const toggleLike = (articleId) => {
    if (likedArticles.includes(articleId)) {
      setLikedArticles(likedArticles.filter(id => id !== articleId));
      setToastMessage("Article removed from liked articles");
    } else {
      setLikedArticles([...likedArticles, articleId]);
      setToastMessage("Article added to liked articles");
    }
    setShowToast(true);
  };

  // Toggle article save
  const toggleSave = (articleId) => {
    if (savedArticles.includes(articleId)) {
      setSavedArticles(savedArticles.filter(id => id !== articleId));
      setToastMessage("Article removed from saved articles");
    } else {
      setSavedArticles([...savedArticles, articleId]);
      setToastMessage("Article added to saved articles");
    }
    setShowToast(true);
  };

  // Clear search
  const clearSearch = () => {
    setSearchTerm("");
    setActiveKey(null);
  };

  return (
    <DashboardLayout>
      <div className="help-center-page">
        {/* Header Section */}
        <div className="text-center mb-5 py-5 bg-primary bg-opacity-10 rounded">
          <h1 className="display-5 fw-bold mb-3 text-primary">How can we help you?</h1>
          <p className="lead text-muted mb-4">
            Find answers to common questions or contact our support team
          </p>
          
          {/* Search Bar */}
          <div className="row justify-content-center">
            <div className="col-md-8">
              <InputGroup size="lg">
                <InputGroup.Text className="bg-white">
                  <Search />
                </InputGroup.Text>
                <Form.Control
                  type="search"
                  placeholder="Search for answers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="py-3"
                />
                {searchTerm && (
                  <Button 
                    variant="outline-secondary" 
                    onClick={clearSearch}
                  >
                    Clear
                  </Button>
                )}
                <Button variant="primary" className="px-4">
                  Search
                </Button>
              </InputGroup>
              <div className="mt-2">
                <small className="text-muted">
                  Try searching for "billing", "recommendations", or "account settings"
                </small>
              </div>
            </div>
          </div>
        </div>

        {showAlert && (
          <Alert variant="success" className="mb-4 d-flex align-items-center" dismissible onClose={() => setShowAlert(false)}>
            <CheckCircle size={20} className="me-2 flex-shrink-0" />
            <div>
              <strong>Thank you for your message!</strong> We'll get back to you within 24 hours. A confirmation has been sent to your email.
            </div>
          </Alert>
        )}

        <Tabs
          activeKey={activeTab}
          onSelect={(k) => setActiveTab(k)}
          className="mb-4"
          fill
        >
          <Tab eventKey="faq" title="FAQ & Help Articles">
            <Row>
              {/* Quick Help Cards */}
              <Col lg={12} className="mb-5">
                <h3 className="mb-4">Quick Help</h3>
                <Row>
                  <Col md={6} lg={3} className="mb-3">
                    <Card className="h-100 text-center hover-shadow border-0">
                      <Card.Body className="p-4">
                        <div className="icon-wrapper bg-primary bg-opacity-10 rounded-circle mx-auto mb-3">
                          <Book size={24} className="text-primary" />
                        </div>
                        <h5>Knowledge Base</h5>
                        <p className="text-muted">Browse our comprehensive guides and tutorials</p>
                        <Button variant="outline-primary" size="sm">
                          Explore
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3} className="mb-3">
                    <Card className="h-100 text-center hover-shadow border-0">
                      <Card.Body className="p-4">
                        <div className="icon-wrapper bg-success bg-opacity-10 rounded-circle mx-auto mb-3">
                          <CameraVideo size={24} className="text-success" />
                        </div>
                        <h5>Video Tutorials</h5>
                        <p className="text-muted">Watch step-by-step video guides</p>
                        <Button variant="outline-success" size="sm">
                          Watch
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3} className="mb-3">
                    <Card className="h-100 text-center hover-shadow border-0">
                      <Card.Body className="p-4">
                        <div className="icon-wrapper bg-warning bg-opacity-10 rounded-circle mx-auto mb-3">
                          <Lightbulb size={24} className="text-warning" />
                        </div>
                        <h5>Best Practices</h5>
                        <p className="text-muted">Learn how to get the most out of RecommendAs</p>
                        <Button variant="outline-warning" size="sm">
                          Learn
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6} lg={3} className="mb-3">
                    <Card className="h-100 text-center hover-shadow border-0" role="button" onClick={() => setShowContactModal(true)}>
                      <Card.Body className="p-4">
                        <div className="icon-wrapper bg-info bg-opacity-10 rounded-circle mx-auto mb-3">
                          <ChatDots size={24} className="text-info" />
                        </div>
                        <h5>Contact Support</h5>
                        <p className="text-muted">Get help from our support team</p>
                        <Button variant="outline-info" size="sm">
                          Contact
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Col>

              {/* FAQ Section */}
              <Col lg={8} className="mb-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h3 className="mb-0">Frequently Asked Questions</h3>
                  <Badge bg="primary" pill>
                    {faqCategories.reduce((total, category) => total + category.questions.length, 0)} articles
                  </Badge>
                </div>
                
                {filteredFAQs.length > 0 ? (
                  <Accordion activeKey={activeKey} onSelect={setActiveKey} flush>
                    {filteredFAQs.map((category, categoryIndex) => (
                      <div key={categoryIndex} className="mb-4">
                        <h5 className="d-flex align-items-center mb-3">
                          <span className="me-2">{category.icon}</span>
                          {category.title}
                          <Badge bg="outline-secondary" className="ms-2" pill>
                            {category.questions.length}
                          </Badge>
                        </h5>
                        {category.questions.map((item, index) => (
                          <Accordion.Item key={index} eventKey={`${categoryIndex}-${index}`} className="mb-2">
                            <Accordion.Header>
                              {item.question}
                            </Accordion.Header>
                            <Accordion.Body>
                              <p className="mb-3">{item.answer}</p>
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <small className="text-muted me-3">
                                    <CheckCircle size={14} className="text-success me-1" />
                                    {item.helpful} found this helpful
                                  </small>
                                  <small className="text-muted">
                                    {item.notHelpful} did not
                                  </small>
                                </div>
                                <div>
                                  <Button variant="outline-primary" size="sm" className="me-2">
                                    Yes
                                  </Button>
                                  <Button variant="outline-secondary" size="sm">
                                    No
                                  </Button>
                                </div>
                              </div>
                            </Accordion.Body>
                          </Accordion.Item>
                        ))}
                      </div>
                    ))}
                  </Accordion>
                ) : (
                  <Card className="border-0 shadow-sm">
                    <Card.Body className="text-center py-5">
                      <Search size={48} className="text-muted mb-3" />
                      <h5>No results found</h5>
                      <p className="text-muted mb-4">
                        We couldn't find any articles matching "{searchTerm}"
                      </p>
                      <Button 
                        variant="primary" 
                        onClick={clearSearch}
                        className="me-2"
                      >
                        Clear Search
                      </Button>
                      <Button 
                        variant="outline-primary" 
                        onClick={() => setShowContactModal(true)}
                      >
                        Contact Support
                      </Button>
                    </Card.Body>
                  </Card>
                )}
              </Col>

              {/* Popular Articles & Resources */}
              <Col lg={4} className="mb-5">
                {/* Popular Articles */}
                <Card className="mb-4 border-0 shadow-sm">
                  <Card.Header className="bg-white">
                    <h5 className="mb-0 d-flex align-items-center">
                      <Journal className="me-2 text-primary" />
                      Popular Articles
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    <ListGroup variant="flush">
                      {popularArticles.map((article, index) => (
                        <ListGroup.Item key={index} className="px-0 py-3 border-bottom">
                          <div className="d-flex align-items-start">
                            <div className="flex-grow-1">
                              <Badge bg="outline-primary" className="mb-1" pill>
                                {article.category}
                              </Badge>
                              <h6 className="mb-1">{article.title}</h6>
                              <p className="text-muted small mb-2">{article.excerpt}</p>
                              <div className="d-flex justify-content-between align-items-center">
                                <small className="text-muted">
                                  {article.reads} reads • {article.date}
                                </small>
                                <div>
                                  <Button 
                                    variant="link" 
                                    size="sm" 
                                    className="text-muted p-0 me-2"
                                    onClick={() => toggleLike(article.id)}
                                  >
                                    {likedArticles.includes(article.id) ? (
                                      <HeartFill className="text-danger" />
                                    ) : (
                                      <Heart />
                                    )}
                                    <span className="ms-1">{article.likes}</span>
                                  </Button>
                                  <Button 
                                    variant="link" 
                                    size="sm" 
                                    className="text-muted p-0"
                                    onClick={() => toggleSave(article.id)}
                                  >
                                    {savedArticles.includes(article.id) ? (
                                      <BookmarkFill className="text-warning" />
                                    ) : (
                                      <Bookmark />
                                    )}
                                  </Button>
                                </div>
                              </div>
                            </div>
                            <ArrowRight size={16} className="text-muted ms-2 flex-shrink-0" />
                          </div>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                    <Button variant="outline-primary" size="sm" className="w-100 mt-3">
                      View All Articles
                    </Button>
                  </Card.Body>
                </Card>

                {/* Support Resources */}
                <Card className="border-0 shadow-sm">
                  <Card.Header className="bg-white">
                    <h5 className="mb-0 d-flex align-items-center">
                      <Lightbulb className="me-2 text-warning" />
                      Support Resources
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    <div className="d-grid gap-2">
                      <Button variant="outline-primary" className="d-flex align-items-center justify-content-between py-2">
                        <span>
                          <Download className="me-2" />
                          Download User Guide
                        </span>
                        <ArrowRight size={16} />
                      </Button>
                      <Button variant="outline-primary" className="d-flex align-items-center justify-content-between py-2">
                        <span>
                          <CameraVideo className="me-2" />
                          Video Tutorials
                        </span>
                        <ArrowRight size={16} />
                      </Button>
                      <Button variant="outline-primary" className="d-flex align-items-center justify-content-between py-2">
                        <span>
                          <Share className="me-2" />
                          Share Feedback
                        </span>
                        <ArrowRight size={16} />
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Tab>
          
          <Tab eventKey="contact" title="Contact Support">
            <Row className="justify-content-center">
              <Col lg={8}>
                <Card className="border-0 shadow">
                  <Card.Body className="p-5">
                    <div className="text-center mb-5">
                      <h2 className="mb-3">Contact Our Support Team</h2>
                      <p className="text-muted">
                        We're here to help you with any questions or issues you might have
                      </p>
                    </div>
                    
                    <Form onSubmit={handleContactSubmit}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Your Name</Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={contactForm.name}
                              onChange={handleInputChange}
                              required
                              placeholder="Enter your full name"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email Address</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={contactForm.email}
                              onChange={handleInputChange}
                              required
                              placeholder="your.email@example.com"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Category</Form.Label>
                            <Form.Select
                              name="category"
                              value={contactForm.category}
                              onChange={handleInputChange}
                            >
                              {contactCategories.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                  {cat.label}
                                </option>
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Priority</Form.Label>
                            <Form.Select
                              name="priority"
                              value={contactForm.priority}
                              onChange={handleInputChange}
                            >
                              {priorityLevels.map((level) => (
                                <option key={level.value} value={level.value}>
                                  {level.label}
                                </option>
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      
                      <Form.Group className="mb-3">
                        <Form.Label>Subject</Form.Label>
                        <Form.Control
                          type="text"
                          name="subject"
                          value={contactForm.subject}
                          onChange={handleInputChange}
                          required
                          placeholder="Brief description of your issue"
                        />
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label>Message</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={6}
                          name="message"
                          value={contactForm.message}
                          onChange={handleInputChange}
                          required
                          placeholder="Please describe your issue in detail..."
                        />
                      </Form.Group>

                      <div className="d-grid">
                        <Button 
                          type="submit" 
                          variant="primary" 
                          size="lg" 
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                                className="me-2"
                              />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <Envelope className="me-2" />
                              Send Message
                            </>
                          )}
                        </Button>
                      </div>
                    </Form>

                    <hr className="my-5" />

                    <Row>
                      <Col md={6} className="text-center mb-4 mb-md-0">
                        <div className="icon-wrapper bg-primary bg-opacity-10 rounded-circle mx-auto mb-3">
                          <Telephone size={24} className="text-primary" />
                        </div>
                        <h5>Call Us</h5>
                        <p className="text-muted">Mon-Fri, 9am-5pm EST</p>
                        <h4 className="text-primary">+1 (800) 123-4567</h4>
                      </Col>
                      <Col md={6} className="text-center">
                        <div className="icon-wrapper bg-success bg-opacity-10 rounded-circle mx-auto mb-3">
                          <Envelope size={24} className="text-success" />
                        </div>
                        <h5>Email Us</h5>
                        <p className="text-muted">We'll respond within 24 hours</p>
                        <h4 className="text-success">support@recommendas.com</h4>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Tab>
        </Tabs>

        {/* Additional Resources */}
        <Row className="mt-5">
          <Col lg={12}>
            <Card className="bg-primary bg-opacity-5 border-0">
              <Card.Body className="text-center py-5">
                <h3 className="mb-3">Need more help?</h3>
                <p className="text-muted mb-4">
                  Explore our comprehensive documentation and community resources
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Button variant="primary" size="lg" className="px-4">
                    <Book className="me-2" />
                    View Documentation
                  </Button>
                  <Button variant="outline-primary" size="lg" className="px-4">
                    <Person className="me-2" />
                    Community Forum
                  </Button>
                  <Button 
                    variant="outline-primary" 
                    size="lg" 
                    className="px-4"
                    onClick={() => setShowContactModal(true)}
                  >
                    <ChatDots className="me-2" />
                    Contact Support
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Contact Modal */}
        <Modal show={showContactModal} onHide={() => setShowContactModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Contact Support</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleContactSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Category</Form.Label>
                <Form.Select
                  name="category"
                  value={contactForm.category}
                  onChange={handleInputChange}
                >
                  {contactCategories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Your Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={contactForm.name}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={contactForm.email}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Control
                  type="text"
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  value={contactForm.message}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>

              <div className="d-flex align-items-center mb-3">
                <Clock size={20} className="text-primary me-2" />
                <div>
                  <h6 className="mb-0">Response Time</h6>
                  <small className="text-muted">Typically within 24 hours</small>
                </div>
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                className="w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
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
                    <Envelope className="me-2" />
                    Send Message
                  </>
                )}
              </Button>
            </Form>
          </Modal.Body>
        </Modal>

        {/* Toast Notifications */}
        <ToastContainer position="bottom-end" className="p-3">
          <Toast 
            show={showToast} 
            onClose={() => setShowToast(false)} 
            delay={3000} 
            autohide
          >
            <Toast.Header>
              <CheckCircle size={16} className="text-success me-2" />
              <strong className="me-auto">Notification</strong>
              <small>Just now</small>
            </Toast.Header>
            <Toast.Body>{toastMessage}</Toast.Body>
          </Toast>
        </ToastContainer>

        {/* Add custom styles */}
        <style jsx>{`
          .help-center-page {
            min-height: 100vh;
          }
          
          .hover-shadow {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          
          .hover-shadow:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          }
          
          .icon-wrapper {
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .accordion-button:not(.collapsed) {
            background-color: #f8f9fa;
            color: #0d6efd;
            font-weight: 500;
          }
          
          .accordion-button:focus {
            box-shadow: none;
            border-color: rgba(0, 0, 0, 0.125);
          }
          
          .nav-tabs .nav-link {
            color: #6c757d;
            font-weight: 500;
          }
          
          .nav-tabs .nav-link.active {
            color: #0d6efd;
            border-bottom: 3px solid #0d6efd;
          }
        `}</style>
      </div>
    </DashboardLayout>
  );
};

export default HelpCenter;