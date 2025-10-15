import React, { useState, useEffect } from "react";
import DashboardLayout from "../components/dashboards/DashboardLayout";
import {
  Card,
  Form,
  Button,
  Row,
  Col,
  Tab,
  Nav,
  Alert,
  Badge,
  Modal,
  Spinner,
  ProgressBar,
} from "react-bootstrap";
import {
  Person,
  Bell,
  Shield,
  CreditCard,
  CheckCircle,
  Eye,
  EyeSlash,
  InfoCircle,
  Gear,
  Download,
  Upload,
  Key,
  Lock,
  Envelope,
  Calendar,
  Building,
  Clock,
} from "react-bootstrap-icons";

const Settings = () => {
  // State for form data
  // const [profileData, setProfileData] = useState({
  //   displayName: "John Doe",
  //   email: "john.doe@example.com",
  //   timezone: "Eastern Time (ET)",
  //   jobTitle: "Senior Software Engineer",
  //   company: "TechCorp Inc.",
  //   bio: "Experienced software developer with 5+ years in web development and cloud technologies.",
  //   avatar: null
  // });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    requestNotifications: true,
    recommendationNotifications: true,
    marketingNotifications: false,
    pushNotifications: true,
    reminderEmails: true,
    securityAlerts: true,
  });

  const [securityData, setSecurityData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: false,
    activeSessions: [],
  });

  const [billingInfo, setBillingInfo] = useState({
    plan: "Professional",
    nextBillingDate: "2023-12-15",
    cardLastFour: "4242",
    cardExpiry: "12/25",
    cardType: "Visa",
    billingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
  });

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [savedAlert, setSavedAlert] = useState({
    show: false,
    message: "",
    type: "success",
  });
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);
  // const [avatarPreview, setAvatarPreview] = useState(null);
  const [exportProgress, setExportProgress] = useState(0);
  const [showExportModal, setShowExportModal] = useState(false);

  // Load initial data (simulating API call)
  useEffect(() => {
    const loadUserData = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      // In a real app, we would set state with data from API
      setIsLoading(false);
    };

    loadUserData();
  }, []);

  // Handle form changes
  // const handleProfileChange = (e) => {
  //   const { name, value } = e.target;
  //   setProfileData(prev => ({ ...prev, [name]: value }));
  // };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSecurityChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSecurityData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleBillingAddressChange = (e) => {
    const { name, value } = e.target;
    setBillingInfo((prev) => ({
      ...prev,
      billingAddress: {
        ...prev.billingAddress,
        [name]: value,
      },
    }));
  };

  // Handle avatar upload
  // const handleAvatarChange = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     if (file.size > 5 * 1024 * 1024) { // 5MB limit
  //       showAlert("File size must be less than 5MB", "danger");
  //       return;
  //     }

  //     const reader = new FileReader();
  //     reader.onloadend = () => {
  //       setAvatarPreview(reader.result);
  //       setProfileData(prev => ({ ...prev, avatar: file }));
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };

  // Save handlers
  // const saveProfile = async (e) => {
  //   e.preventDefault();
  //   setIsLoading(true);

  //   // Simulate API call
  //   await new Promise(resolve => setTimeout(resolve, 1000));
  //   console.log("Saving profile:", profileData);

  //   setIsLoading(false);
  //   showAlert("Profile settings saved successfully!", "success");
  // };

  const saveNotifications = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Saving notifications:", notificationSettings);

    setIsLoading(false);
    showAlert("Notification preferences updated!", "success");
  };

  const saveSecurity = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      securityData.newPassword &&
      securityData.newPassword !== securityData.confirmPassword
    ) {
      showAlert("New passwords don't match!", "danger");
      return;
    }

    if (securityData.newPassword && securityData.newPassword.length < 8) {
      showAlert("Password must be at least 8 characters long!", "danger");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Saving security settings:", securityData);

    setSecurityData((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
    setIsLoading(false);
    showAlert("Security settings updated successfully!", "success");
  };

  const saveBillingInfo = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Saving billing info:", billingInfo);

    setIsLoading(false);
    showAlert("Billing information updated successfully!", "success");
  };

  const handlePlanChange = async (newPlan) => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setBillingInfo((prev) => ({ ...prev, plan: newPlan }));

    setIsLoading(false);
    showAlert(`Plan changed to ${newPlan} successfully!`, "success");
  };

  const showAlert = (message, type = "success") => {
    setSavedAlert({ show: true, message, type });
    setTimeout(
      () => setSavedAlert({ show: false, message: "", type: "success" }),
      3000
    );
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(!showConfirmPassword);

  // Export data function
  const exportData = () => {
    setShowExportModal(true);
    setExportProgress(0);

    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowExportModal(false), 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  // Terminate session function
  const terminateSession = (sessionId) => {
    setSecurityData((prev) => ({
      ...prev,
      activeSessions: prev.activeSessions.filter(
        (session) => session.id !== sessionId
      ),
    }));
    showAlert("Session terminated successfully", "info");
  };

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="mb-4">
          <h2 className="mb-1 d-flex align-items-center">
            <Gear className="me-2" size={24} />
            Settings
          </h2>
          <p className="text-muted">
            Customize your account preferences and notifications
          </p>
        </div>

        {savedAlert.show && (
          <Alert
            variant={savedAlert.type}
            className="mb-4 d-flex align-items-center">
            <CheckCircle size={20} className="me-2" />
            {savedAlert.message}
          </Alert>
        )}

        {isLoading && (
          <div className="text-center mb-4">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2 text-muted">Saving changes...</p>
          </div>
        )}

        <Tab.Container activeKey={activeTab} onSelect={setActiveTab}>
          <Row>
            <Col lg={3}>
              <Card>
                <Card.Body className="p-2">
                  <Nav variant="pills" className="flex-column">
                    <Nav.Item>
                      <Nav.Link
                        eventKey="notifications"
                        className="d-flex align-items-center">
                        <Bell className="me-2" size={18} />
                        Notifications
                        {!notificationSettings.emailNotifications && (
                          <Badge bg="warning" className="ms-auto">
                            Off
                          </Badge>
                        )}
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link
                        eventKey="privacy"
                        className="d-flex align-items-center">
                        <Shield className="me-2" size={18} />
                        Privacy & Security
                        {securityData.twoFactorEnabled && (
                          <Badge bg="success" className="ms-auto">
                            2FA
                          </Badge>
                        )}
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link
                        eventKey="billing"
                        className="d-flex align-items-center">
                        <CreditCard className="me-2" size={18} />
                        Billing & Plan
                        <Badge bg="primary" className="ms-auto">
                          {billingInfo.plan}
                        </Badge>
                      </Nav.Link>
                    </Nav.Item>
                  </Nav>
                </Card.Body>
              </Card>

              {/* Quick Stats Card */}
              <Card className="mt-3">
                <Card.Header className="bg-light">
                  <h6 className="mb-0">Account Overview</h6>
                </Card.Header>
                <Card.Body>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Plan</span>
                    <strong>{billingInfo.plan}</strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>2FA</span>
                    <strong>
                      {securityData.twoFactorEnabled ? "Enabled" : "Disabled"}
                    </strong>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Email Notifications</span>
                    <strong>
                      {notificationSettings.emailNotifications ? "On" : "Off"}
                    </strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Member Since</span>
                    <strong>Jan 2022</strong>
                  </div>
                </Card.Body>
                <Card.Footer className="bg-light">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="w-100"
                    onClick={exportData}>
                    <Download className="me-1" size={14} />
                    Export Data
                  </Button>
                </Card.Footer>
              </Card>
            </Col>

            <Col lg={9}>
              <Tab.Content>
                {/* Profile Settings Tab */}
                {/* <Tab.Pane eventKey="profile">
                  <Card>
                    <Card.Header>
                      <h5 className="mb-0 d-flex align-items-center">
                        <Person className="me-2" />
                        Profile Settings
                      </h5>
                    </Card.Header>
                    <Card.Body>
                      <div className="text-center mb-4">
                        <div className="position-relative d-inline-block">
                          <img 
                            src={avatarPreview || "https://via.placeholder.com/100"} 
                            alt="Profile" 
                            className="rounded-circle mb-2"
                            width="100"
                            height="100"
                          />
                          <label htmlFor="avatar-upload" className="btn btn-primary btn-sm rounded-circle position-absolute bottom-0 end-0">
                            <Upload size={14} />
                            <input
                              id="avatar-upload"
                              type="file"
                              accept="image/*"
                              onChange={handleAvatarChange}
                              className="d-none"
                            />
                          </label>
                        </div>
                        <p className="text-muted small">Click the camera icon to upload a new photo</p>
                      </div>

                      <Form onSubmit={saveProfile}>
                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Display Name</Form.Label>
                              <Form.Control 
                                type="text" 
                                name="displayName"
                                value={profileData.displayName}
                                onChange={handleProfileChange}
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Email Address</Form.Label>
                              <Form.Control 
                                type="email" 
                                name="email"
                                value={profileData.email}
                                onChange={handleProfileChange}
                              />
                            </Form.Group>
                          </Col>
                        </Row>

                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>
                                <Building className="me-1" size={14} />
                                Job Title
                              </Form.Label>
                              <Form.Control 
                                type="text" 
                                name="jobTitle"
                                value={profileData.jobTitle}
                                onChange={handleProfileChange}
                                placeholder="Enter your job title"
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Company</Form.Label>
                              <Form.Control 
                                type="text" 
                                name="company"
                                value={profileData.company}
                                onChange={handleProfileChange}
                                placeholder="Enter your company name"
                              />
                            </Form.Group>
                          </Col>
                        </Row>

                        <Form.Group className="mb-3">
                          <Form.Label>
                            <Clock className="me-1" size={14} />
                            Timezone
                          </Form.Label>
                          <Form.Select 
                            name="timezone"
                            value={profileData.timezone}
                            onChange={handleProfileChange}
                          >
                            <option value="Eastern Time (ET)">Eastern Time (ET)</option>
                            <option value="Central Time (CT)">Central Time (CT)</option>
                            <option value="Mountain Time (MT)">Mountain Time (MT)</option>
                            <option value="Pacific Time (PT)">Pacific Time (PT)</option>
                            <option value="Alaska Time (AKT)">Alaska Time (AKT)</option>
                            <option value="Hawaii-Aleutian Time (HT)">Hawaii-Aleutian Time (HT)</option>
                          </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-4">
                          <Form.Label>Bio</Form.Label>
                          <Form.Control 
                            as="textarea" 
                            rows={3}
                            name="bio"
                            value={profileData.bio}
                            onChange={handleProfileChange}
                            placeholder="Tell us a bit about yourself..."
                          />
                          <Form.Text className="text-muted">
                            {profileData.bio.length}/200 characters
                          </Form.Text>
                        </Form.Group>

                        <Button variant="primary" type="submit" disabled={isLoading}>
                          {isLoading ? <Spinner animation="border" size="sm" className="me-2" /> : null}
                          Save Changes
                        </Button>
                        <Button variant="outline-secondary" className="ms-2">Cancel</Button>
                      </Form>
                    </Card.Body>
                  </Card>
                </Tab.Pane> */}

                {/* Notifications Tab */}
                <Tab.Pane eventKey="notifications">
                  <Card>
                    <Card.Header>
                      <h5 className="mb-0 d-flex align-items-center">
                        <Bell className="me-2" />
                        Notification Settings
                      </h5>
                    </Card.Header>
                    <Card.Body>
                      <Form onSubmit={saveNotifications}>
                        <h6 className="mb-3 d-flex align-items-center">
                          <Envelope className="me-2" />
                          Email Notifications
                        </h6>
                        <Form.Check
                          type="switch"
                          id="email-notifications"
                          name="emailNotifications"
                          label="Enable Email Notifications"
                          checked={notificationSettings.emailNotifications}
                          onChange={handleNotificationChange}
                          className="mb-3"
                        />

                        <div
                          className={
                            !notificationSettings.emailNotifications
                              ? "opacity-50"
                              : ""
                          }>
                          <Form.Check
                            type="switch"
                            id="request-notifications"
                            name="requestNotifications"
                            label="New Request Notifications"
                            checked={notificationSettings.requestNotifications}
                            onChange={handleNotificationChange}
                            className="mb-3"
                            disabled={!notificationSettings.emailNotifications}
                          />
                          <Form.Check
                            type="switch"
                            id="recommendation-notifications"
                            name="recommendationNotifications"
                            label="Recommendation Completed Notifications"
                            checked={
                              notificationSettings.recommendationNotifications
                            }
                            onChange={handleNotificationChange}
                            className="mb-3"
                            disabled={!notificationSettings.emailNotifications}
                          />
                          <Form.Check
                            type="switch"
                            id="reminder-emails"
                            name="reminderEmails"
                            label="Reminder Emails"
                            checked={notificationSettings.reminderEmails}
                            onChange={handleNotificationChange}
                            className="mb-3"
                            disabled={!notificationSettings.emailNotifications}
                          />
                          <Form.Check
                            type="switch"
                            id="security-alerts"
                            name="securityAlerts"
                            label="Security Alerts"
                            checked={notificationSettings.securityAlerts}
                            onChange={handleNotificationChange}
                            className="mb-3"
                            disabled={!notificationSettings.emailNotifications}
                          />
                        </div>

                        <hr className="my-4" />

                        <h6 className="mb-3">Other Notifications</h6>
                        <Form.Check
                          type="switch"
                          id="push-notifications"
                          name="pushNotifications"
                          label="Push Notifications"
                          checked={notificationSettings.pushNotifications}
                          onChange={handleNotificationChange}
                          className="mb-3"
                        />
                        <Form.Check
                          type="switch"
                          id="marketing-notifications"
                          name="marketingNotifications"
                          label="Marketing Emails"
                          checked={notificationSettings.marketingNotifications}
                          onChange={handleNotificationChange}
                          className="mb-4"
                        />

                        <Button
                          variant="primary"
                          type="submit"
                          disabled={isLoading}>
                          {isLoading ? (
                            <Spinner
                              animation="border"
                              size="sm"
                              className="me-2"
                            />
                          ) : null}
                          Save Preferences
                        </Button>
                        <Button variant="outline-secondary" className="ms-2">
                          Reset to Default
                        </Button>
                      </Form>
                    </Card.Body>
                  </Card>
                </Tab.Pane>

                {/* Privacy & Security Tab */}
                <Tab.Pane eventKey="privacy">
                  <Card>
                    <Card.Header>
                      <h5 className="mb-0 d-flex align-items-center">
                        <Shield className="me-2" />
                        Privacy & Security
                      </h5>
                    </Card.Header>
                    <Card.Body>
                      <Form onSubmit={saveSecurity}>
                        <h6 className="mb-3 d-flex align-items-center">
                          <Key className="me-2" />
                          Change Password
                        </h6>
                        <Form.Group className="mb-3">
                          <Form.Label>Current Password</Form.Label>
                          <div className="position-relative">
                            <Form.Control
                              type={showPassword ? "text" : "password"}
                              name="currentPassword"
                              value={securityData.currentPassword}
                              onChange={handleSecurityChange}
                              placeholder="Enter current password"
                            />
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              className="position-absolute end-0 top-0 border-0 bg-transparent"
                              style={{ padding: "0.375rem 0.75rem" }}
                              onClick={togglePasswordVisibility}>
                              {showPassword ? (
                                <EyeSlash size={16} />
                              ) : (
                                <Eye size={16} />
                              )}
                            </Button>
                          </div>
                        </Form.Group>

                        <Form.Group className="mb-3">
                          <Form.Label>New Password</Form.Label>
                          <Form.Control
                            type="password"
                            name="newPassword"
                            value={securityData.newPassword}
                            onChange={handleSecurityChange}
                            placeholder="Enter new password"
                          />
                          <Form.Text className="text-muted">
                            Password must be at least 8 characters long
                          </Form.Text>
                        </Form.Group>

                        <Form.Group className="mb-4">
                          <Form.Label>Confirm New Password</Form.Label>
                          <div className="position-relative">
                            <Form.Control
                              type={showConfirmPassword ? "text" : "password"}
                              name="confirmPassword"
                              value={securityData.confirmPassword}
                              onChange={handleSecurityChange}
                              placeholder="Confirm new password"
                            />
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              className="position-absolute end-0 top-0 border-0 bg-transparent"
                              style={{ padding: "0.375rem 0.75rem" }}
                              onClick={toggleConfirmPasswordVisibility}>
                              {showConfirmPassword ? (
                                <EyeSlash size={16} />
                              ) : (
                                <Eye size={16} />
                              )}
                            </Button>
                          </div>
                        </Form.Group>

                        <hr className="my-4" />

                        <h6 className="mb-3 d-flex align-items-center">
                          <Lock className="me-2" />
                          Security Settings
                        </h6>
                        <Form.Check
                          type="switch"
                          id="two-factor"
                          name="twoFactorEnabled"
                          label="Enable Two-Factor Authentication"
                          checked={securityData.twoFactorEnabled}
                          onChange={handleSecurityChange}
                          className="mb-3"
                        />
                        {securityData.twoFactorEnabled && (
                          <Alert
                            variant="info"
                            className="d-flex align-items-center">
                            <InfoCircle className="me-2" size={20} />
                            Two-factor authentication is currently enabled on
                            your account.
                          </Alert>
                        )}

                        <div className="mb-4">
                          <h6 className="mb-3">Active Sessions</h6>
                          {securityData.activeSessions.length > 0 ? (
                            securityData.activeSessions.map((session) => (
                              <div
                                key={session.id}
                                className="border rounded p-3 mb-2">
                                <div className="d-flex justify-content-between">
                                  <div>
                                    <strong>{session.device}</strong>
                                    <p className="mb-0 text-muted small">
                                      {session.location} • Last active:{" "}
                                      {session.lastActive}
                                    </p>
                                  </div>
                                  <Button
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={() =>
                                      terminateSession(session.id)
                                    }>
                                    Terminate
                                  </Button>
                                </div>
                              </div>
                            ))
                          ) : (
                            <Alert variant="light" className="mb-0">
                              No active sessions found.
                            </Alert>
                          )}
                        </div>

                        <Button
                          variant="primary"
                          type="submit"
                          className="me-2"
                          disabled={isLoading}>
                          {isLoading ? (
                            <Spinner
                              animation="border"
                              size="sm"
                              className="me-2"
                            />
                          ) : null}
                          Update Security Settings
                        </Button>
                        <Button
                          variant="outline-danger"
                          onClick={() => setShowCancelModal(true)}>
                          Delete Account
                        </Button>
                      </Form>
                    </Card.Body>
                  </Card>
                </Tab.Pane>

                {/* Billing & Plan Tab */}
                <Tab.Pane eventKey="billing">
                  <Card>
                    <Card.Header>
                      <h5 className="mb-0 d-flex align-items-center">
                        <CreditCard className="me-2" />
                        Billing & Plan
                      </h5>
                    </Card.Header>
                    <Card.Body>
                      <Form onSubmit={saveBillingInfo}>
                        <div className="mb-4">
                          <h6>
                            Current Plan:{" "}
                            <Badge bg="primary">{billingInfo.plan}</Badge>
                          </h6>
                          <p className="text-muted">
                            <Calendar className="me-1" size={14} />
                            Your next billing date is{" "}
                            {new Date(
                              billingInfo.nextBillingDate
                            ).toLocaleDateString()}
                          </p>
                        </div>

                        <Row className="mb-4">
                          <Col md={6}>
                            <Card className="h-100">
                              <Card.Body>
                                <h5>Basic</h5>
                                <h3 className="text-primary">
                                  $0
                                  <span className="text-muted small">
                                    /month
                                  </span>
                                </h3>
                                <ul className="list-unstyled mt-3">
                                  <li className="mb-2">
                                    ✓ 5 recommendation requests
                                  </li>
                                  <li className="mb-2">✓ Basic profile</li>
                                  <li className="mb-2">✓ Email support</li>
                                  <li className="text-muted">
                                    ✗ Advanced analytics
                                  </li>
                                  <li className="text-muted">
                                    ✗ Priority support
                                  </li>
                                </ul>
                                <Button
                                  variant={
                                    billingInfo.plan === "Basic"
                                      ? "outline-primary"
                                      : "outline-secondary"
                                  }
                                  className="w-100"
                                  onClick={() => handlePlanChange("Basic")}
                                  disabled={
                                    billingInfo.plan === "Basic" || isLoading
                                  }>
                                  {billingInfo.plan === "Basic"
                                    ? "Current Plan"
                                    : "Downgrade to Basic"}
                                </Button>
                              </Card.Body>
                            </Card>
                          </Col>
                          <Col md={6}>
                            <Card className="h-100 border-primary">
                              <Card.Body>
                                <div className="d-flex justify-content-between align-items-center">
                                  <h5>Professional</h5>
                                  <Badge bg="primary">Recommended</Badge>
                                </div>
                                <h3 className="text-primary">
                                  $9
                                  <span className="text-muted small">
                                    /month
                                  </span>
                                </h3>
                                <ul className="list-unstyled mt-3">
                                  <li className="mb-2">✓ Unlimited requests</li>
                                  <li className="mb-2">✓ Enhanced profile</li>
                                  <li className="mb-2">✓ Priority support</li>
                                  <li className="mb-2">✓ Advanced analytics</li>
                                  <li className="mb-2">✓ PDF exports</li>
                                </ul>
                                <Button
                                  variant={
                                    billingInfo.plan === "Professional"
                                      ? "primary"
                                      : "outline-primary"
                                  }
                                  className="w-100"
                                  onClick={() =>
                                    handlePlanChange("Professional")
                                  }
                                  disabled={
                                    billingInfo.plan === "Professional" ||
                                    isLoading
                                  }>
                                  {billingInfo.plan === "Professional"
                                    ? "Current Plan"
                                    : "Upgrade to Professional"}
                                </Button>
                              </Card.Body>
                            </Card>
                          </Col>
                        </Row>

                        <div className="mb-4">
                          <h6>Payment Method</h6>
                          <div className="d-flex align-items-center p-3 border rounded">
                            <CreditCard size={24} className="me-3" />
                            <div>
                              <strong>
                                {billingInfo.cardType} ending in{" "}
                                {billingInfo.cardLastFour}
                              </strong>
                              <p className="text-muted mb-0">
                                Expires {billingInfo.cardExpiry}
                              </p>
                            </div>
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="ms-auto">
                              Update
                            </Button>
                          </div>
                        </div>

                        <h6 className="mb-3">Billing Address</h6>
                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Street Address</Form.Label>
                              <Form.Control
                                type="text"
                                name="street"
                                value={billingInfo.billingAddress.street}
                                onChange={handleBillingAddressChange}
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>City</Form.Label>
                              <Form.Control
                                type="text"
                                name="city"
                                value={billingInfo.billingAddress.city}
                                onChange={handleBillingAddressChange}
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                        <Row>
                          <Col md={4}>
                            <Form.Group className="mb-3">
                              <Form.Label>State</Form.Label>
                              <Form.Control
                                type="text"
                                name="state"
                                value={billingInfo.billingAddress.state}
                                onChange={handleBillingAddressChange}
                              />
                            </Form.Group>
                          </Col>
                          <Col md={4}>
                            <Form.Group className="mb-3">
                              <Form.Label>ZIP Code</Form.Label>
                              <Form.Control
                                type="text"
                                name="zipCode"
                                value={billingInfo.billingAddress.zipCode}
                                onChange={handleBillingAddressChange}
                              />
                            </Form.Group>
                          </Col>
                          <Col md={4}>
                            <Form.Group className="mb-4">
                              <Form.Label>Country</Form.Label>
                              <Form.Control
                                type="text"
                                name="country"
                                value={billingInfo.billingAddress.country}
                                onChange={handleBillingAddressChange}
                              />
                            </Form.Group>
                          </Col>
                        </Row>

                        <Button
                          variant="primary"
                          type="submit"
                          className="me-2"
                          disabled={isLoading}>
                          {isLoading ? (
                            <Spinner
                              animation="border"
                              size="sm"
                              className="me-2"
                            />
                          ) : null}
                          Update Billing Info
                        </Button>
                        <Button variant="outline-primary" className="me-2">
                          View Billing History
                        </Button>
                        <Button variant="outline-secondary">
                          Download Invoices
                        </Button>
                      </Form>
                    </Card.Body>
                  </Card>
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>

        {/* Delete Account Modal */}
        <Modal show={showCancelModal} onHide={() => setShowCancelModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Delete Account</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Alert variant="danger">
              <strong>Warning:</strong> This action cannot be undone. All your
              data will be permanently deleted.
            </Alert>
            <p>
              Are you sure you want to delete your account? This will remove all
              your recommendations, requests, and profile information.
            </p>
            <Form.Group className="mb-3">
              <Form.Label>Enter your password to confirm</Form.Label>
              <Form.Control type="password" placeholder="Your password" />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowCancelModal(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setShowCancelModal(false);
                showAlert(
                  "Account deletion scheduled. You will receive a confirmation email.",
                  "info"
                );
              }}>
              Delete Account
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Export Data Modal */}
        <Modal show={showExportModal} onHide={() => setShowExportModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Export Data</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Preparing your data for export. This may take a few moments.</p>
            <ProgressBar
              now={exportProgress}
              label={`${exportProgress}%`}
              className="mb-3"
            />
            {exportProgress === 100 && (
              <Alert variant="success" className="mb-0">
                Your data has been successfully exported!
              </Alert>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="primary"
              onClick={() => setShowExportModal(false)}
              disabled={exportProgress < 100}>
              Download
            </Button>
            <Button
              variant="secondary"
              onClick={() => setShowExportModal(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
