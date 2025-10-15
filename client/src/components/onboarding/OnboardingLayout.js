import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import AccountSelection from "./steps/AccountSelection";

const OnboardingLayout = () => {
  const { isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh", backgroundColor: "#f8f9fa" }}
      >
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        paddingTop: "2rem",
      }}
    >
      <AccountSelection />
    </div>
  );
};

export default OnboardingLayout;