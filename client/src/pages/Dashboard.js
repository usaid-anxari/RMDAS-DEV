import React, { useState, useEffect } from "react";
import DashboardLayout from "../components/dashboards/DashboardLayout";
import StatsOverview from "../components/dashboards/StatsOverview";
import RecentActivity from "../components/dashboards/RecentActivity";
import RecommendationRequests from "../components/dashboards/RecommendationRequests";
import MyRecommendations from "../components/dashboards/MyRecommendations";
import QuickActions from "../components/dashboards/QuickActions";
import WidgetComponents from "../components/dashboards/WidgetComponent";
import useAxios from "../api/axiosClient";
import { Spinner, Alert } from "react-bootstrap";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const api = useAxios();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("/api/dashboard");
        setDashboardData(response.data.data);
      } catch (err) {
        setError("Failed to load dashboard data");
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "50vh" }}>
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3 font-weight-bold">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Alert variant="danger">{error}</Alert>
      </DashboardLayout>
    );
  }
  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="mb-4">
          <h2 className="mb-1">Dashboard</h2>
          <p className="text-muted">
            Welcome back
            {dashboardData?.profile?.name
              ? `, ${dashboardData.profile.name}`
              : ""}
            ! Here's what's happening with your recommendations.
          </p>
          {dashboardData?.message && (
            <Alert variant="info" className="mt-3">
              {dashboardData.message}
            </Alert>
          )}
          {dashboardData?.profile?.slug && (
            <Alert variant="success" className="mt-3">
              <strong>Your public profile:</strong>{" "}
              <a
                href={`/${dashboardData.profile.type}/${dashboardData.profile.slug}`}
                target="_blank"
                rel="noopener noreferrer">
                {window.location.origin}/{dashboardData.profile.type}/
                {dashboardData.profile.slug}
              </a>
            </Alert>
          )}
        </div>

        <StatsOverview />

        <div className="row mt-4">
          <div className="col-lg-6 mb-4">
            <RecommendationRequests />
          </div>
          <div className="col-lg-6 mb-4">
            <MyRecommendations />
          </div>
        </div>

        <div className="row">
          <div className="col-lg-4 mb-4">
            <RecentActivity />
          </div>
          <div className="col-lg-4 mb-4">
            <QuickActions />
          </div>

          <div className="col-lg-4 mb-4">
            <WidgetComponents />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
