import React from "react";
import { Link } from "react-router-dom";

const ProfileStrength = ({ completion }) => {
  const getProgressColor = (percent) => {
    if (percent >= 80) return "bg-success";
    if (percent >= 60) return "bg-primary";
    if (percent >= 40) return "bg-warning";
    return "bg-danger";
  };

  return (
    <div className="card h-100">
      <div className="card-body">
        <h5 className="card-title">Profile Strength</h5>
        <div className="progress mb-3" style={{height: '10px'}}>
          <div 
            className={`progress-bar ${getProgressColor(completion)}`}
            role="progressbar" 
            style={{width: `${completion}%`}}
            aria-valuenow={completion} 
            aria-valuemin="0" 
            aria-valuemax="100"
          ></div>
        </div>
        <p className="card-text small text-muted mb-3">
          {completion < 100 
            ? `Complete your profile to look more credible to potential clients and employers.` 
            : `Your profile is complete! You're ready to make a great impression.`}
        </p>
        {completion < 100 && (
          <Link to="/profile" className="btn btn-sm btn-outline-primary">Complete Your Profile</Link>
        )}
      </div>
    </div>
  );
};

export default ProfileStrength;