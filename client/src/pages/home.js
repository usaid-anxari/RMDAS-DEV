import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/home/Navigation";
import HeroSection from "../components/home/HeroSection";
import HowItWorks from "../components/home/HowItWorks";
import AudienceSection from "../components/home/AudienceSection";
import Testimonials from "../components/home/Testimonials";
import CallToAction from "../components/home/CallToAction";
import AuthModals from "../components/home/AuthModals";
import Footer from "../components/home/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

function Home() {
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const handleOpenLoginModal = () => setShowLoginModal(true);
  const handleCloseLoginModal = () => setShowLoginModal(false);

  return (
    <>
      <Navigation
        handleOpenModal={handleOpenModal}
        handleOpenLoginModal={handleOpenLoginModal}
      />

      <HeroSection />

      <HowItWorks />

      <AudienceSection />

      <Testimonials />

      <CallToAction handleOpenModal={handleOpenModal} />

      <AuthModals
        showModal={showModal}
        handleCloseModal={handleCloseModal}
        showLoginModal={showLoginModal}
        handleCloseLoginModal={handleCloseLoginModal}
      />

      <Footer />
    </>
  );
}

export default Home;
