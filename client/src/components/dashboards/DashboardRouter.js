import React from "react";
import { useLocation } from "react-router-dom";
import Dashboard from "../../pages/Dashboard";
import ProfileCompletion from "./ProfileCompletion";
import RecommendationRequests from "./RecommendationRequests";

const DashboardRouter = () => {
  const location = useLocation();
  
  // You can customize what shows based on the route
  const renderContent = () => {
    switch(location.pathname) {
      case '/dashboard/profile':
        return (
          <div className="dashboard-page">
            <div className="mb-4">
              <h2 className="mb-1">My Profile</h2>
              <p className="text-muted">Manage your profile information</p>
            </div>
            <ProfileCompletion />
          </div>
        );
      case '/dashboard/requests':
        return (
          <div className="dashboard-page">
            <div className="mb-4">
              <h2 className="mb-1">Recommendation Requests</h2>
              <p className="text-muted">Manage your recommendation requests</p>
            </div>
            <RecommendationRequests />
          </div>
        );
      case '/dashboard/recommendations':
        return (
          <div className="dashboard-page">
            <div className="mb-4">
              <h2 className="mb-1">My Recommendations</h2>
              <p className="text-muted">View your recommendations</p>
            </div>
            {/* Add recommendations content here */}
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return renderContent();
};

export default DashboardRouter;