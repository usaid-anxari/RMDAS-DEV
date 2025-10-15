import React, { useState, useEffect } from 'react';

const ShopifyWidget = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({
    position: 'product_page',
    style: 'badge',
    showCredentials: true,
    autoInstall: false
  });

  // Fetch recommendations from API
  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      // This would be replaced with your actual API endpoint
      const response = await fetch('https://api.yourservice.com/recommendations');
      const data = await response.json();
      setRecommendations(data.recommendations || []);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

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

  // Initialize on component mount
  useEffect(() => {
    fetchRecommendations();
  }, []);

  return (
    <div className="shopify-widget">
      <div className="card">
        <div className="card-header">
          <h3>Shopify App</h3>
          <p className="text-muted">Add recommendations to your Shopify store</p>
        </div>
        <div className="card-body">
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

export default ShopifyWidget;