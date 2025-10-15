import React, { useState } from 'react';
import WordPressWidget from './WordPressWidget';
import ShopifyWidget from './ShopifyWidget';

const WidgetComponents = () => {
  const [activeTab, setActiveTab] = useState('wordpress');

  return (
    <div className="widget-components">
      <div className="card">
        <div className="card-header">
          <h2>Installation Widgets</h2>
          <p className="text-muted">Add your recommendations to any website</p>
        </div>
        <div className="card-body">
          <ul className="nav nav-tabs mb-4">
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'wordpress' ? 'active' : ''}`}
                onClick={() => setActiveTab('wordpress')}
              >
                <i className="fab fa-wordpress me-2"></i>
                WordPress
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'shopify' ? 'active' : ''}`}
                onClick={() => setActiveTab('shopify')}
              >
                <i className="fab fa-shopify me-2"></i>
                Shopify
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'generic' ? 'active' : ''}`}
                onClick={() => setActiveTab('generic')}
              >
                <i className="fas fa-code me-2"></i>
                Generic HTML
              </button>
            </li>
          </ul>
          
          <div className="tab-content">
            {activeTab === 'wordpress' && <WordPressWidget />}
            {activeTab === 'shopify' && <ShopifyWidget />}
            {activeTab === 'generic' && <GenericWidget />}
          </div>
        </div>
      </div>
    </div>
  );
};

// Generic HTML Widget (simplified version)
const GenericWidget = () => {
  const [embedCode] = useState(`
    <div id="cf-recommendations-widget" data-user-id="USER_UNIQUE_ID"></div>
    <script src="https://cdn.yourservice.com/widget.js" async></script>
  `.trim());

  const copyEmbedCode = () => {
    navigator.clipboard.writeText(embedCode);
    alert('Embed code copied to clipboard!');
  };

  return (
    <div className="generic-widget">
      <div className="row">
        <div className="col-md-6">
          <h4>Generic HTML Widget</h4>
          <p className="text-muted">Add recommendations to any website with a simple code snippet.</p>
          
          <div className="mb-3">
            <label className="form-label">Embed Code</label>
            <textarea 
              className="form-control"
              value={embedCode}
              readOnly
              rows="5"
            />
          </div>
          
          <button className="btn btn-primary" onClick={copyEmbedCode}>
            Copy Embed Code
          </button>
          
          <div className="mt-3">
            <h5>Installation Instructions</h5>
            <ol className="small">
              <li>Copy the code above</li>
              <li>Paste it into your website's HTML before the closing &lt;/body&gt; tag</li>
              <li>The widget will automatically appear on your site</li>
              <li>Customize the appearance through your dashboard settings</li>
            </ol>
          </div>
        </div>
        
        <div className="col-md-6">
          <h4>Preview</h4>
          <div className="border rounded p-3 bg-light">
            <div className="recommendation-widget-preview">
              <div className="d-flex align-items-start mb-3">
                <img 
                  src="https://randomuser.me/api/portraits/men/32.jpg" 
                  alt="Sample"
                  className="rounded-circle me-3"
                  width="50"
                  height="50"
                />
                <div className="flex-grow-1">
                  <p className="mb-2">"This service exceeded my expectations. The quality was outstanding!"</p>
                  <div>
                    <strong>John Smith</strong>
                    <div className="text-muted small">Marketing Director at Example Co.</div>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <button className="btn btn-sm btn-outline-primary">
                  View All Recommendations
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WidgetComponents;