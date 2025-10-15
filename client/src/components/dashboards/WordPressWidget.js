import React, { useState, useEffect } from 'react';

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

  // Generate WordPress shortcode
  const generateShortcode = () => {
    return `[credentialflow_widget layout="${settings.layout}" count="${settings.count}" show_images="${settings.showImages}"]`;
  };

  // Copy shortcode to clipboard
  const copyShortcode = () => {
    navigator.clipboard.writeText(generateShortcode());
    alert('Shortcode copied to clipboard!');
  };

  // Initialize on component mount
  useEffect(() => {
    fetchRecommendations();
  }, []);

  return (
    <div className="wordpress-widget">
      <div className="card">
        <div className="card-header">
          <h3>WordPress Widget</h3>
          <p className="text-muted">Add recommendations to your WordPress site</p>
        </div>
        <div className="card-body">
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

export default WordPressWidget;