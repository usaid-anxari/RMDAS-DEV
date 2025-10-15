import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./store/store";
import Home from "./pages/home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Requests from "./pages/Requests";
import Settings from "./pages/Settings";
import HelpCenter from "./pages/help";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthGuard from "./components/AuthGuard";
import { ToastProvider } from "./contexts/ToastContext";
import ToastContainer from "./components/ToastContainer";
import OnboardingLayout from "./components/onboarding/OnboardingLayout";
import VerifyEmail from "./components/onboarding/VerifyEmail";
import UserRegistration from "./components/onboarding/steps/UserRegistration";
import CompanyRegistration from "./components/onboarding/steps/CompanyRegistration";
import RecommendationLayout from "./components/dashboards/recommendation/RecommendationLayout";
import { useProfileCheck } from "./hooks/useProfileCheck";
import RecommendationRequests from "./components/dashboards/RecommendationRequests";
import PublicProfile from "./components/PublicProfile";
import Inbox from "./pages/inbox";
import InvitationRedirect from "./components/InvitationRedirect";

// Create a component that uses the profile check inside Router
const AppContent = () => {
  useProfileCheck(); // Now inside Router context
  return (
    <Routes>
      {/* Public routes - no protection needed */}
      <Route path="/" element={<Home />} />

      <Route path="/help" element={<HelpCenter />} />
      <Route
        path="/user-registration"
        element={
          <AuthGuard>
            <UserRegistration />
          </AuthGuard>
        }
      />
      <Route
        path="/company-registration"
        element={
          <AuthGuard>
            <CompanyRegistration />
          </AuthGuard>
        }
      />

      <Route path="/invite/:token" element={<InvitationRedirect />} />
      <Route
        path="/dashboard/invite/:token"
        element={
          <ProtectedRoute>
            <RecommendationLayout isDashboardMode={true} />
          </ProtectedRoute>
        }
      />

      {/* Public profile routes */}
      <Route path="/user/:slug" element={<PublicProfile type="user" />} />
      <Route path="/company/:slug" element={<PublicProfile type="company" />} />
      <Route
        path="/onboarding"
        element={
          <AuthGuard>
            <OnboardingLayout />
          </AuthGuard>
        }
      />

      <Route
        path="/verify-email"
        element={
          <AuthGuard>
            <VerifyEmail />
          </AuthGuard>
        }
      />

      <Route
        path="/complete-profile"
        element={
          <AuthGuard>
            <OnboardingLayout />
          </AuthGuard>
        }
      />

      {/* Protected routes - require authentication */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/requests"
        element={
          <ProtectedRoute>
            <Requests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/recommendations"
        element={
          <ProtectedRoute>
            <RecommendationRequests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/inbox"
        element={
          <ProtectedRoute>
            <Inbox />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ToastProvider>
          <Router>
            <AppContent />
            <ToastContainer />
          </Router>
        </ToastProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
