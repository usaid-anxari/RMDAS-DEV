import React from "react";
import { Link } from "react-router-dom";

const RecommendationPreview = ({ recommendations }) => {
  return (
    <div className="card h-100 mb-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Your Recommendations</h5>
        <Link to="/recommendations" className="btn btn-sm btn-outline-primary">View All</Link>
      </div>
      <div className="card-body">
        {recommendations && recommendations.length > 0 ? (
          recommendations.slice(0, 2).map(rec => (
            <div key={rec.id} className="mb-3 pb-3 border-bottom">
              <p className="mb-2">"{rec.content.length > 120 ? rec.content.substring(0, 120) + '...' : rec.content}"</p>
              <div className="d-flex align-items-center">
                <img src={rec.authorAvatar} alt={rec.authorName} className="rounded-circle me-2" width="24" height="24" />
                <div className="small">
                  <strong>{rec.authorName}</strong>, {rec.authorTitle}
                </div>
              </div>
              {rec.pdfUrl && (
                <span className="badge bg-success mt-2">
                  <i className="fas fa-file-pdf me-1"></i> Signed PDF
                </span>
              )}
            </div>
          ))
        ) : (
          <p className="text-muted">You haven't received any recommendations yet. Send your first request!</p>
        )}
      </div>
    </div>
  );
};

export default RecommendationPreview;