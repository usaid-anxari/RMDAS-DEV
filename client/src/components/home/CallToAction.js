import React from "react";
import Button from "react-bootstrap/Button";

const CallToAction = ({ handleOpenModal }) => {
  return (
    <section
      className="cta-banner"
      style={{
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(/images/BG.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "15px",
        padding: "40px",
        margin: "0 10% 48px",
        color: "white",
        position: "relative",
        minHeight: "250px",
        maxHeight: "350px",
      }}
    >
      {/* Text content */}
      <div style={{ flex: 1, zIndex: 1 }}>
        <h2 style={{ fontWeight: "bold", marginBottom: "16px" }}>Get Started Now</h2>
        <p style={{ fontSize: "18px", marginBottom: "24px", width: "340%" }}>
          Your achievements deserve to be recognized. Start building your verified endorsement
          library and make every recommendation count
        </p>
        <Button
          variant="dark"
          size="lg"
          className="fw-semibold px-5 hero-cta-btn"
          onClick={handleOpenModal}
          style={{ boxShadow: "0 0 10px 2px rgba(255,255,255,0.15)" }}
        >
          Join now
        </Button>
      </div>

      {/* Right-side image */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          zIndex: 1,
        }}
      >
        <img
          src="/images/bottom-banner-side-image.png"
          alt="Illustration"
          style={{
            maxHeight: "330rem",
            width: "60rem",
            objectFit: "contain",
          }}
        />
      </div>
    </section>
  );
};

export default CallToAction;