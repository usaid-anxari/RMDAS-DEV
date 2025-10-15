import React, { useState, useEffect } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Dropdown from "react-bootstrap/Dropdown";
import Button from "react-bootstrap/Button";
import { 
  Envelope, 
  CheckCircle, 
  Clock, 
  XCircle,
  ArrowUp,
  ArrowDown,
  ThreeDots,
  Download,
  Calendar,
  Filter
} from "react-bootstrap-icons";
import useAxios from "../../api/axiosClient";

const StatCard = ({ title, value, change, icon: Icon, color, period, onPeriodChange, isLoading }) => {
  const colorVariants = {
    primary: { bg: 'bg-primary-light', text: 'text-primary', border: 'border-primary' },
    success: { bg: 'bg-success-light', text: 'text-success', border: 'border-success' },
    warning: { bg: 'bg-warning-light', text: 'text-warning', border: 'border-warning' },
    info: { bg: 'bg-info-light', text: 'text-info', border: 'border-info' },
    danger: { bg: 'bg-danger-light', text: 'text-danger', border: 'border-danger' }
  };

  const colorConfig = colorVariants[color] || colorVariants.primary;

  return (
    <Col md={6} lg={3} className="mb-4">
      <Card className={`stat-card h-100 border-${color} border-top-4`}>
        <Card.Body className="position-relative">
          {isLoading && (
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-light bg-opacity-75">
              <div className="spinner-border spinner-border-sm" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}
          
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h6 className="card-title text-muted text-uppercase small fw-semibold mb-0">{title}</h6>
            <Dropdown>
              <Dropdown.Toggle variant="link" size="sm" className="p-0 text-muted">
                <ThreeDots size={14} />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item>
                  <Download size={14} className="me-2" />
                  Export Data
                </Dropdown.Item>
                <Dropdown.Item>
                  <Filter size={14} className="me-2" />
                  Filter
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>

          <div className="d-flex justify-content-between align-items-end">
            <div>
              <h3 className="card-value mb-1 fw-bold">{value}</h3>
              <p className={`card-change mb-0 small d-flex align-items-center ${change >= 0 ? 'text-success' : 'text-danger'}`}>
                {change >= 0 ? (
                  <ArrowUp size={12} className="me-1" />
                ) : (
                  <ArrowDown size={12} className="me-1" />
                )}
                {change >= 0 ? '+' : ''}{change}% from last {period}
              </p>
            </div>
            <div className={`stat-icon p-3 rounded-3 ${colorConfig.bg}`}>
              <Icon size={24} className={colorConfig.text} />
            </div>
          </div>

          {period && (
            <div className="mt-3">
              <small className="text-muted d-flex align-items-center">
                <Calendar size={12} className="me-1" />
                Period: {period}
              </small>
            </div>
          )}
        </Card.Body>
      </Card>
    </Col>
  );
};

const StatsOverview = () => {
  const [stats, setStats] = useState([]);
  const [timeRange, setTimeRange] = useState("week");
  const [isLoading, setIsLoading] = useState(true);

  const api = useAxios();

  // Fetch real stats data
  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/api/invitations/stats');
        const data = response.data.data;
        
        const statsData = [
          {
            title: "Total Requests",
            value: data.totalInvites.toString(),
            change: 0, // Calculate change if you have historical data
            icon: Envelope,
            color: "primary",
            details: `${data.totalInvites} total recommendation requests`
          },
          {
            title: "Completed",
            value: data.completedInvites.toString(),
            change: 0,
            icon: CheckCircle,
            color: "success",
            details: `${data.completedInvites} completed recommendations`
          },
          {
            title: "Pending",
            value: data.pendingInvites.toString(),
            change: 0,
            icon: Clock,
            color: "warning",
            details: `${data.pendingInvites} pending requests`
          },
          {
            title: "Expired",
            value: data.expiredInvites.toString(),
            change: 0,
            icon: XCircle,
            color: "danger",
            details: `${data.expiredInvites} expired requests`
          }
        ];
        setStats(statsData);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
        // Fallback to empty stats
        setStats([
          { title: "Total Requests", value: "0", change: 0, icon: Envelope, color: "primary" },
          { title: "Completed", value: "0", change: 0, icon: CheckCircle, color: "success" },
          { title: "Pending", value: "0", change: 0, icon: Clock, color: "warning" },
          { title: "Expired", value: "0", change: 0, icon: XCircle, color: "danger" }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [timeRange]);

  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    // In a real app, this would trigger a new API call
  };

  const handleExportData = () => {
    alert("Exporting statistics data...");
    // In a real app, this would trigger a download
  };

  const getPeriodText = (range) => {
    switch (range) {
      case "day": return "day";
      case "week": return "week";
      case "month": return "month";
      case "year": return "year";
      default: return "week";
    }
  };

  return (
    <div className="stats-overview">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Performance Overview</h5>
        <div className="d-flex gap-2">
          <Dropdown>
            <Dropdown.Toggle variant="outline-secondary" size="sm">
              <Calendar size={14} className="me-2" />
              {timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={() => handleTimeRangeChange("day")}>Today</Dropdown.Item>
              <Dropdown.Item onClick={() => handleTimeRangeChange("week")}>This Week</Dropdown.Item>
              <Dropdown.Item onClick={() => handleTimeRangeChange("month")}>This Month</Dropdown.Item>
              <Dropdown.Item onClick={() => handleTimeRangeChange("year")}>This Year</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
          <Button variant="outline-primary" size="sm" onClick={handleExportData}>
            <Download size={14} className="me-2" />
            Export
          </Button>
        </div>
      </div>

      <Row>
        {stats.map((stat, index) => (
          <StatCard 
            key={index} 
            {...stat} 
            period={getPeriodText(timeRange)}
            isLoading={isLoading}
          />
        ))}
      </Row>

      {/* Additional summary row */}
      <Row>
        <Col lg={12}>
          <Card className="mt-3">
            <Card.Body className="py-2">
              <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  Last updated: {new Date().toLocaleString()}
                </small>
                <small className="text-muted">
                  Data refreshes automatically every 24 hours
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Add some custom styles */}
      <style jsx>{`
        .stat-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .border-top-4 {
          border-top-width: 4px !important;
        }
        
        .bg-primary-light { background-color: rgba(13, 110, 253, 0.1); }
        .bg-success-light { background-color: rgba(25, 135, 84, 0.1); }
        .bg-warning-light { background-color: rgba(255, 193, 7, 0.1); }
        .bg-info-light { background-color: rgba(13, 202, 240, 0.1); }
        .bg-danger-light { background-color: rgba(220, 53, 69, 0.1); }
        
        .stat-icon {
          transition: transform 0.2s ease;
        }
        
        .stat-card:hover .stat-icon {
          transform: scale(1.1);
        }
        
        .card-value {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
        }
        
        .card-change {
          font-size: 0.875rem;
        }
        
        .card-title {
          font-size: 0.8rem;
          letter-spacing: 0.5px;
        }
      `}</style>
    </div>
  );
};

export default StatsOverview;