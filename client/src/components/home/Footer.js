import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Modal from "react-bootstrap/Modal";
import { FOOTER_LINKS, SOCIAL_ICONS } from "../../constants/homeConstants";
import "./Footer.css"; // Import the CSS file

const Footer = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  const handleIconClick = (platform) => {
    setModalContent(platform);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalContent(null);
  };

  return (
    <>
      <footer className="footer-section bg-sky-900 text-black pt-5 pb-6 border-top border-sky-700"
      style={{background:"linear-gradient(135deg, #e6f0fa 0%, #b3d4fc 100%)"}}
      >
        <Container>
          <Row className="mb-5 pt-3">
            {/* Brand Column */}
            <Col lg={3} md={6} className="mb-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <img
                  src="/logo192.png"
                  alt="Recommendas Logo"
                  className="img-fluid"
                  style={{ height: 40 }}
                />
                <h5 className="fw-bold mb-0 text-black">Recommendas</h5>
              </div>
              <p className="text-sky-200 mb-3">
                Simplifying professional recommendations to help you build credibility with ease.
              </p>
              <div className="social-icons d-flex gap-3">
                {SOCIAL_ICONS.map((icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-sky-300 hover:text-black transition"
                  >
                    <img
                      src={icon.src}
                      alt={icon.alt}
                      style={{ width: "35px", height: "35px" }}
                    />
                  </a>
                ))}
              </div>
            </Col>

            {/* Quick Links Column */}
            <Col lg={2} md={6} className="mb-4">
              <h6 className="text-sky-300 fw-bold mb-3">QUICK LINKS</h6>
              <ul className="list-unstyled">
                {FOOTER_LINKS.quickLinks.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a
                      href={link.href}
                      className="text-black text-decoration-none hover-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>

            {/* Company Column */}
            <Col lg={2} md={6} className="mb-4">
              <h6 className="text-sky-300 fw-bold mb-3">COMPANY</h6>
              <ul className="list-unstyled">
                {FOOTER_LINKS.company.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a
                      href={link.href}
                      className="text-black text-decoration-none hover-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>

            {/* Legal Column */}
            <Col lg={2} md={6} className="mb-4">
              <h6 className="text-sky-300 fw-bold mb-3">LEGAL</h6>
              <ul className="list-unstyled">
                {FOOTER_LINKS.legal.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a
                      href={link.href}
                      className="text-black text-decoration-none hover-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Col>

            {/* Newsletter Column */}
            <Col lg={3} md={6} className="mb-4">
              <h6 className="text-sky-300 fw-bold mb-3">NEWSLETTER</h6>
              <p className="text-sky-200 mb-3">
                Subscribe to get updates and offers about new features.
              </p>
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control bg-sky-800 border-sky-700 text-black"
                  placeholder="Your email"
                  aria-label="Your email"
                />
                <button className="btn btn-primary" type="button">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
              <div className="app-badges mt-4">
                <h6 className="text-sky-300 fw-bold mb-2">AVAILABLE FOR</h6>
                <div className="d-flex gap-2">
                  <div 
                    className="d-flex flex-column align-items-center text-decoration-none platform-icon"
                    onClick={() => handleIconClick("shopify")}
                  >
                    <div className="bg-white p-2 rounded-3 mb-1">
                      <img
                        src="https://cdn.worldvectorlogo.com/logos/shopify.svg"
                        alt="Shopify"
                        className="img-fluid"
                        style={{ height: 30, width: "auto" }}
                      />
                    </div>
                    <span className="text-blue small">Shopify</span>
                  </div>
                  <div 
                    className="d-flex flex-column align-items-center text-decoration-none platform-icon"
                    onClick={() => handleIconClick("wordpress")}
                  >
                    <div className="bg-white p-2 rounded-3 mb-1">
                      <img
                        src="https://img.icons8.com/?size=80&id=aMLZmDlq6SvC&format=png"
                        alt="WordPress"
                        className="img-fluid"
                        style={{ height: 30, width: "auto" }}
                      />
                    </div>
                    <span className="text-blue small">WordPress</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>

          <hr className="border-sky-700 my-4" />

          <Row className="align-items-center">
            <Col md={6} className="mb-9 mb-md-0 ">
              <small className="text-sky-300">
                &copy; 2025 Recommendas. Powered by ThinKASA. All rights reserved.
              </small>
            </Col>
            <Col md={6} className="text-md-end">
              <div className="payment-methods d-inline-flex gap-2">
                <i className="fab fa-cc-visa text-sky-300 fa-lg"></i>
                <i className="fab fa-cc-mastercard text-sky-300 fa-lg"></i>
                <i className="fab fa-cc-paypal text-sky-300 fa-lg"></i>
                <i className="fab fa-cc-apple-pay text-sky-300 fa-lg"></i>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>

      {/* Modal for displaying widgets */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {modalContent === "wordpress" ? "WordPress Widget" : "Shopify App"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {modalContent === "wordpress" ? (
            <WordPressWidget />
          ) : (
            <ShopifyWidget />
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};

// WordPress Widget Component
const WordPressWidget = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({
    layout: 'grid',
    showImages: true,
    count: 3,
    colors: {
      primary: '#3498db',
      text: '#333333',
      background: '#ffffff'
    }
  });

  // Generate WordPress shortcode
  const generateShortcode = () => {
    return `[credentialflow_widget layout="${settings.layout}" count="${settings.count}" show_images="${settings.showImages}"]`;
  };

  // Copy shortcode to clipboard
  const copyShortcode = () => {
    navigator.clipboard.writeText(generateShortcode());
    alert('Shortcode copied to clipboard!');
  };

  // Mock data for demonstration
  React.useEffect(() => {
    setTimeout(() => {
      setRecommendations([
        {
          id: 1,
          content: "This product has completely transformed my workflow. Highly recommended for professionals looking to increase productivity.",
          authorName: "Sarah Johnson",
          authorTitle: "Marketing Director, TechCorp",
          authorAvatar: "https://randomuser.me/api/portraits/women/12.jpg",
          pdfUrl: "#"
        },
        {
          id: 2,
          content: "I've tried many solutions, but this one stands out for its ease of use and powerful features. The support team is also exceptional.",
          authorName: "Michael Chen",
          authorTitle: "Software Engineer, InnovateCo",
          authorAvatar: "https://randomuser.me/api/portraits/men/32.jpg",
          pdfUrl: "#"
        },
        {
          id: 3,
          content: "As a small business owner, this tool has helped me establish credibility with my clients. The recommendation system is seamless.",
          authorName: "Jessica Williams",
          authorTitle: "Founder, Creative Solutions",
          authorAvatar: "https://randomuser.me/api/portraits/women/65.jpg",
          pdfUrl: "#"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="wordpress-widget">
      <div className="row">
        <div className="col-md-6">
          <h4>Configuration</h4>
          
          <div className="mb-3">
            <label className="form-label">Layout</label>
            <select 
              className="form-select"
              value={settings.layout}
              onChange={(e) => setSettings({...settings, layout: e.target.value})}
            >
              <option value="grid">Grid</option>
              <option value="list">List</option>
              <option value="carousel">Carousel</option>
            </select>
          </div>
          
          <div className="mb-3">
            <label className="form-label">Number to display</label>
            <input 
              type="number" 
              className="form-control"
              value={settings.count}
              onChange={(e) => setSettings({...settings, count: parseInt(e.target.value)})}
              min="1"
              max="10"
            />
          </div>
          
          <div className="form-check mb-3">
            <input 
              className="form-check-input"
              type="checkbox"
              checked={settings.showImages}
              onChange={(e) => setSettings({...settings, showImages: e.target.checked})}
            />
            <label className="form-check-label">Show author images</label>
          </div>
          
          <div className="mb-3">
            <label className="form-label">Primary color</label>
            <input 
              type="color" 
              className="form-control form-control-color"
              value={settings.colors.primary}
              onChange={(e) => setSettings({
                ...settings, 
                colors: {...settings.colors, primary: e.target.value}
              })}
            />
          </div>
          
          <div className="mb-4">
            <h5>Shortcode</h5>
            <div className="input-group">
              <input 
                type="text" 
                className="form-control"
                value={generateShortcode()}
                readOnly
              />
              <button className="btn btn-primary" onClick={copyShortcode}>
                Copy
              </button>
            </div>
            <div className="form-text">
              Paste this shortcode into any WordPress post or page.
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <h4>Preview</h4>
          <div className="border rounded p-3 bg-light">
            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading recommendations...</p>
              </div>
            ) : recommendations.length > 0 ? (
              <WidgetPreview 
                recommendations={recommendations.slice(0, settings.count)} 
                settings={settings}
              />
            ) : (
              <div className="text-center py-4">
                <p className="text-muted">No recommendations yet.</p>
                <button className="btn btn-sm btn-outline-primary">
                  Request your first recommendation
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Widget Preview Component
const WidgetPreview = ({ recommendations, settings }) => {
  return (
    <div className={`widget-preview ${settings.layout}`}>
      {recommendations.map(rec => (
        <div key={rec.id} className="recommendation-item mb-3 p-3 bg-white rounded">
          <div className="d-flex align-items-start">
            {settings.showImages && rec.authorAvatar && (
              <img 
                src={rec.authorAvatar} 
                alt={rec.authorName}
                className="rounded-circle me-3"
                width="50"
                height="50"
              />
            )}
            <div className="flex-grow-1">
              <p className="mb-2">"{rec.content}"</p>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <strong>{rec.authorName}</strong>
                  <div className="text-muted small">{rec.authorTitle}</div>
                </div>
                {rec.pdfUrl && (
                  <a 
                    href={rec.pdfUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-outline-primary"
                  >
                    View PDF
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Shopify Widget Component
const ShopifyWidget = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({
    position: 'product_page',
    style: 'badge',
    showCredentials: true,
    autoInstall: false
  });

  // Generate embed code for Shopify
  const generateEmbedCode = () => {
    return `
      <!-- CredentialFlow Recommendations Widget -->
      <div id="cf-recommendations-widget" 
           data-user-id="USER_UNIQUE_ID" 
           data-style="${settings.style}"
           data-position="${settings.position}">
      </div>
      <script src="https://cdn.yourservice.com/shopify-widget.js" async></script>
      <!-- End CredentialFlow -->
    `.trim();
  };

  // Copy embed code to clipboard
  const copyEmbedCode = () => {
    navigator.clipboard.writeText(generateEmbedCode());
    alert('Embed code copied to clipboard!');
  };

  // Connect to Shopify (simulated)
  const connectToShopify = () => {
    // In a real implementation, this would redirect to Shopify OAuth
    alert('Redirecting to Shopify App installation...');
  };

  // Mock data for demonstration
  React.useEffect(() => {
    setTimeout(() => {
      setRecommendations([
        {
          id: 1,
          content: "This product has completely transformed my workflow. Highly recommended for professionals looking to increase productivity.",
          authorName: "Sarah Johnson",
          authorTitle: "Marketing Director, TechCorp",
          authorAvatar: "https://randomuser.me/api/portraits/women/12.jpg",
          pdfUrl: "#"
        },
        {
          id: 2,
          content: "I've tried many solutions, but this one stands out for its ease of use and powerful features. The support team is also exceptional.",
          authorName: "Michael Chen",
          authorTitle: "Software Engineer, InnovateCo",
          authorAvatar: "https://randomuser.me/api/portraits/men/32.jpg",
          pdfUrl: "#"
        },
        {
          id: 3,
          content: "As a small business owner, this tool has helped me establish credibility with my clients. The recommendation system is seamless.",
          authorName: "Jessica Williams",
          authorTitle: "Founder, Creative Solutions",
          authorAvatar: "https://randomuser.me/api/portraits/women/65.jpg",
          pdfUrl: "#"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="shopify-widget">
      <div className="row">
        <div className="col-md-6">
          <h4>Configuration</h4>
          
          <div className="mb-3">
            <label className="form-label">Display Position</label>
            <select 
              className="form-select"
              value={settings.position}
              onChange={(e) => setSettings({...settings, position: e.target.value})}
            >
              <option value="product_page">Product Page</option>
              <option value="cart_page">Cart Page</option>
              <option value="homepage">Homepage</option>
              <option value="footer">Footer</option>
            </select>
          </div>
          
          <div className="mb-3">
            <label className="form-label">Widget Style</label>
            <select 
              className="form-select"
              value={settings.style}
              onChange={(e) => setSettings({...settings, style: e.target.value})}
            >
              <option value="badge">Trust Badge</option>
              <option value="card">Recommendation Cards</option>
              <option value="carousel">Testimonial Carousel</option>
              <option value="minimal">Minimalist</option>
            </select>
          </div>
          
          <div className="form-check mb-3">
            <input 
              className="form-check-input"
              type="checkbox"
              checked={settings.showCredentials}
              onChange={(e) => setSettings({...settings, showCredentials: e.target.checked})}
            />
            <label className="form-check-label">Show credentials/verification</label>
          </div>
          
          <div className="form-check mb-4">
            <input 
              className="form-check-input"
              type="checkbox"
              checked={settings.autoInstall}
              onChange={(e) => setSettings({...settings, autoInstall: e.target.checked})}
            />
            <label className="form-check-label">Auto-install on all pages</label>
          </div>
          
          <div className="d-grid gap-2">
            <button className="btn btn-success" onClick={connectToShopify}>
              <i className="fab fa-shopify me-2"></i>
              Install on Shopify
            </button>
            
            <div className="text-center my-2">OR</div>
            
            <div className="mb-3">
              <h5>Manual Installation</h5>
              <div className="input-group">
                <textarea 
                  className="form-control"
                  value={generateEmbedCode()}
                  readOnly
                  rows="4"
                />
              </div>
              <div className="form-text">
                Add this code to your Shopify theme liquid files.
              </div>
              <button className="btn btn-outline-primary mt-2 w-100" onClick={copyEmbedCode}>
                Copy Embed Code
              </button>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <h4>Preview</h4>
          <div className="border rounded p-3 bg-light">
            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading recommendations...</p>
              </div>
            ) : recommendations.length > 0 ? (
              <ShopifyPreview 
                recommendations={recommendations} 
                settings={settings}
              />
            ) : (
              <div className="text-center py-4">
                <p className="text-muted">No recommendations yet.</p>
                <button className="btn btn-sm btn-outline-primary">
                  Request your first recommendation
                </button>
              </div>
            )}
          </div>
          
          <div className="mt-4">
            <h5>Installation Instructions</h5>
            <ol className="small">
              <li>Click "Install on Shopify" to automatically add the widget to your store</li>
              <li>Or copy the manual embed code and paste it into your theme files</li>
              <li>For manual installation, add the code before the closing &lt;/body&gt; tag</li>
              <li>Customize the appearance using the options on the left</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

// Shopify Preview Component
const ShopifyPreview = ({ recommendations, settings }) => {
  if (settings.style === 'badge') {
    return (
      <div className="shopify-badge-preview text-center">
        <div className="bg-white p-4 rounded shadow-sm">
          <h5 className="text-muted">Trusted By Professionals</h5>
          <div className="d-flex justify-content-center flex-wrap mt-3">
            {recommendations.slice(0, 4).map(rec => (
              <div key={rec.id} className="mx-2 my-1">
                <div className="d-flex align-items-center">
                  <img 
                    src={rec.authorAvatar} 
                    alt={rec.authorName}
                    className="rounded-circle me-2"
                    width="30"
                    height="30"
                  />
                  <div className="text-start">
                    <div className="fw-bold">{rec.authorName.split(' ')[0]}</div>
                    <div className="small text-muted" style={{fontSize: '0.7em'}}>
                      {rec.authorTitle.split(',')[0]}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <button className="btn btn-sm btn-outline-secondary">
              View All Recommendations
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  // Default card view
  return (
    <div className="shopify-preview">
      {recommendations.slice(0, 2).map(rec => (
        <div key={rec.id} className="card mb-3">
          <div className="card-body">
            <div className="d-flex">
              <img 
                src={rec.authorAvatar} 
                alt={rec.authorName}
                className="rounded-circle me-3"
                width="40"
                height="40"
              />
              <div className="flex-grow-1">
                <p className="mb-2">"{rec.content.substring(0, 100)}..."</p>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{rec.authorName}</strong>
                    <div className="text-muted small">{rec.authorTitle}</div>
                  </div>
                  {settings.showCredentials && rec.pdfUrl && (
                    <span className="badge bg-success">
                      <i className="fas fa-check-circle me-1"></i> Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Footer;