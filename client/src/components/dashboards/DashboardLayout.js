import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "./styles/dashboard.css"; // Fixed import statement

const DashboardLayout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="dashboard-container">
      <Sidebar collapsed={sidebarCollapsed} />
      <div className={`main-content ${sidebarCollapsed ? "collapsed" : ""}`}>
        <Header onToggleSidebar={toggleSidebar} />
        <Container fluid className="dashboard-content">
          {children}
        </Container>
      </div>
    </div>
  );
};

export default DashboardLayout;
