import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import DashboardLayout from "../components/dashboards/DashboardLayout";
import {
  Card,
  Row,
  Col,
  Form,
  Button,
  Alert,
  ProgressBar,
  Modal,
  Spinner,
} from "react-bootstrap";
import {
  CheckCircle,
  Download,
  Link45deg,
  Globe,
  ClipboardCheck,
} from "react-bootstrap-icons";
import { useToast } from "../contexts/ToastContext";
import useAxios from "../api/axiosClient";

const Profile = () => {
  const { showSuccess, showError, showWarning, showInfo } = useToast();
  const { accountType } = useSelector((state) => state.auth);
  const api = useAxios();

  // State for form data
  const [profileData, setProfileData] = useState({});
  const [loading, setLoading] = useState(true);
  const [profileType, setProfileType] = useState(null);
  const [updating, setUpdating] = useState(false);

  // Fetch profile data on component mount
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/profile/me');
      const { type, profile } = response.data;
      setProfileType(type);
      setProfileData(profile);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      showError('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  // UI state
  const [savedAlert, setSavedAlert] = useState({
    show: false,
    message: "",
    type: "success",
  });
  const [linkCopied, setLinkCopied] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Handle form changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      
      // Prepare update payload based on profile type
      const updatePayload = {
        accountType: profileType,
        profileData: profileData
      };
      
      await api.put('/api/profile/me', updatePayload);
      showSuccess("💾 Profile information saved successfully!");
      showAlert("Profile information saved successfully!", "success");
      
      // Refresh profile data
      await fetchProfile();
    } catch (error) {
      console.error('Failed to save profile:', error);
      showError('Failed to save profile. Please try again.');
      showAlert('Failed to save profile. Please try again.', 'danger');
    } finally {
      setUpdating(false);
    }
  };

  const showAlert = (message, type = "success") => {
    setSavedAlert({ show: true, message, type });
    setTimeout(
      () => setSavedAlert({ show: false, message: "", type: "success" }),
      3000
    );
  };

  const downloadProfilePDF = () => {
    showInfo("📄 Preparing your profile download...");

    // Simulate PDF generation delay
    setTimeout(() => {
      try {
        // Create a blob with sample content (in a real app, you'd generate a proper PDF)
        const profileContent = `
          Profile: ${profileData.firstName} ${profileData.lastName}
          Email: ${profileData.email}
          Position: ${profileData.jobTitle} at ${profileData.company}
          Location: ${profileData.location}
          Bio: ${profileData.bio}
          Skills: ${profileData.skills.join(", ")}
        `;

        const blob = new Blob([profileContent], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.download = `${profileData.firstName}-${profileData.lastName}-profile.pdf`;
        link.href = url;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();

        // Clean up
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 100);

        showSuccess("📄 Profile downloaded successfully!");
      } catch (error) {
        console.error("Error downloading profile:", error);
        showError("Failed to download profile. Please try again.");
      }
    }, 1500);
  };

  // Copy profile link
  const copyProfileLink = () => {
    const link = `${window.location.origin}/${profileType}/${profileData.slug}`;
    navigator.clipboard.writeText(link).then(() => {
      setLinkCopied(true);
      showSuccess("🔗 Profile link copied to clipboard!");
      setTimeout(() => setLinkCopied(false), 2000);
    });
  };

  // const addSkill = () => {
  //   if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
  //     setProfileData((prev) => ({
  //       ...prev,
  //       skills: [...prev.skills, newSkill.trim()],
  //     }));
  //     setNewSkill("");
  //     showSuccess("🎯 Skill added successfully!");
  //   }
  // };

  // const removeSkill = (skillToRemove) => {
  //   setProfileData((prev) => ({
  //     ...prev,
  //     skills: prev.skills.filter((skill) => skill !== skillToRemove),
  //   }));
  //   showInfo("🗑️ Skill removed!");
  // };

  // const handleKeyPress = (e) => {
  //   if (e.key === "Enter") {
  //     e.preventDefault();
  //     addSkill();
  //   }
  // };

  // Calculate profile completion percentage
  const calculateCompletion = () => {
    let completed = 0;
    let total = 0;
    
    if (profileType === 'user') {
      total = 6;
      if (profileData.firstName) completed++;
      if (profileData.lastName) completed++;
      if (profileData.email) completed++;
      if (profileData.phone) completed++;
      if (profileData.jobTitle) completed++;
      if (profileData.companyName) completed++;
    } else if (profileType === 'company') {
      total = 5;
      if (profileData.companyName) completed++;
      if (profileData.email) completed++;
      if (profileData.phone) completed++;
      if (profileData.address) completed++;
      if (profileData.website) completed++;
    }
    
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };
  const completionPercentage = calculateCompletion();

  // Two-factor authentication toggle
  // const toggleTwoFactor = () => {
  //   setTwoFactorEnabled(!twoFactorEnabled);
  //   if (twoFactorEnabled) {
  //     showWarning("🔓 Two-factor authentication disabled");
  //   } else {
  //     showSuccess("🔒 Two-factor authentication enabled");
  //   }
  // };

  // Delete account function
  const deleteAccount = () => {
    console.log("Account deletion requested");
    setShowDeleteModal(false);
    showWarning(
      "⚠️ Account deletion process initiated. Check your email for confirmation."
    );
  };

  // View login activity

  if (loading) {
    return (
      <DashboardLayout>
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3">Loading profile...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="mb-1">My Profile</h2>
            <p className="text-muted">
              Manage your personal information and settings
            </p>
          </div>
          <div className="d-flex align-items-center">
            <div className="me-3 text-end">
              <div className="small text-muted">Profile Completion</div>
              <ProgressBar
                now={completionPercentage}
                className="mb-1"
                style={{ height: "6px", width: "120px" }}
                variant={
                  completionPercentage < 50
                    ? "warning"
                    : completionPercentage < 80
                    ? "info"
                    : "success"
                }
              />
              <div className="small fw-medium">
                {completionPercentage}% Complete
              </div>
            </div>
          </div>
        </div>

        {savedAlert.show && (
          <Alert
            variant={savedAlert.type}
            className="mb-4 d-flex align-items-center">
            <CheckCircle size={20} className="me-2 flex-shrink-0" />
            <span>{savedAlert.message}</span>
          </Alert>
        )}

        <Row>
          <Col lg={4} className="mb-4">
            {/* Profile Card */}
            <Card id="profile-card" className="text-center h-100">
              <Card.Body className="d-flex flex-column">
                <h4 className="mb-1">
                  {profileType === 'user' 
                    ? `${profileData.firstName || ''} ${profileData.lastName || ''}`.trim()
                    : profileData.companyName || 'Company Name'
                  }
                </h4>
                {profileType === 'user' && (
                  <p className="text-muted mb-2">
                    {profileData.jobTitle} {profileData.companyName && `at ${profileData.companyName}`}
                  </p>
                )}
                {profileType === 'company' && profileData.address && (
                  <p className="text-muted mb-3">
                    <Globe size={14} className="me-1" />
                    {profileData.address}
                  </p>
                )}

                {/* <div className="d-flex justify-content-center flex-wrap gap-1 mb-3">
                  {profileData.skills.slice(0, 5).map((skill, index) => (
                    <Badge
                      key={index}
                      bg="light"
                      text="dark"
                      className="px-2 py-1">
                      {skill}
                    </Badge>
                  ))}
                  {profileData.skills.length > 5 && (
                    <Badge bg="light" text="dark" className="px-2 py-1">
                      +{profileData.skills.length - 5} more
                    </Badge>
                  )}
                </div> */}

                {/* <div className="d-flex justify-content-center gap-2 mb-4">
                  {socialLinks.linkedin && (
                    <a
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        className="rounded-circle">
                        <Linkedin size={16} />
                      </Button>
                    </a>
                  )}
                  {socialLinks.github && (
                    <a
                      href={socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none">
                      <Button
                        variant="outline-dark"
                        size="sm"
                        className="rounded-circle">
                        <Github size={16} />
                      </Button>
                    </a>
                  )}
                  {socialLinks.twitter && (
                    <a
                      href={socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none">
                      <Button
                        variant="outline-info"
                        size="sm"
                        className="rounded-circle">
                        <Twitter size={16} />
                      </Button>
                    </a>
                  )}
                </div> */}

                <div className="mt-auto d-grid gap-2">
                  <Button
                    variant="outline-primary"
                    onClick={downloadProfilePDF}
                    className="d-flex align-items-center justify-content-center">
                    <Download className="me-2" size={16} />
                    Download Profile
                  </Button>
                  <Button
                    variant={
                      linkCopied ? "outline-success" : "outline-secondary"
                    }
                    onClick={copyProfileLink}
                    className="d-flex align-items-center justify-content-center">
                    {linkCopied ? (
                      <>
                        <ClipboardCheck className="me-2" size={16} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Link45deg className="me-2" size={16} />
                        Copy Profile Link
                      </>
                    )}
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={8} className="mb-4">
            <Card className="h-100">
              {/* <Card.Header className="bg-white border-0 pt-3">
                <Tabs
                  activeKey={activeTab}
                  onSelect={setActiveTab}
                  className="mb-0 border-bottom-0"
                  fill>
                  <Tab
                    eventKey="personal"
                    title={
                      <span className="d-flex align-items-center">
                        <Person className="me-1" size={16} />
                        Personal
                      </span>
                    }
                  />
                  <Tab
                    eventKey="social"
                    title={
                      <span className="d-flex align-items-center">
                        <Linkedin className="me-1" size={16} />
                        Social
                      </span>
                    }
                  />
                  <Tab
                    eventKey="security"
                    title={
                      <span className="d-flex align-items-center">
                        <Shield className="me-1" size={16} />
                        Security
                      </span>
                    }
                  />
                </Tabs>
              </Card.Header> */}
              <Card.Body className="pt-4">
                {/* Personal Information Tab */}

                <Form onSubmit={saveProfile}>
                  {profileType === 'user' ? (
                    // User Profile Fields
                    <>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>First Name *</Form.Label>
                            <Form.Control
                              type="text"
                              name="firstName"
                              value={profileData.firstName || ''}
                              onChange={handleProfileChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Last Name</Form.Label>
                            <Form.Control
                              type="text"
                              name="lastName"
                              value={profileData.lastName || ''}
                              onChange={handleProfileChange}
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Job Title</Form.Label>
                            <Form.Control
                              type="text"
                              name="jobTitle"
                              value={profileData.jobTitle || ''}
                              onChange={handleProfileChange}
                              placeholder="e.g. Senior Software Engineer"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Company Name</Form.Label>
                            <Form.Control
                              type="text"
                              name="companyName"
                              value={profileData.companyName || ''}
                              onChange={handleProfileChange}
                              placeholder="e.g. TechCorp Inc."
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email Address *</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={profileData.email || ''}
                              onChange={handleProfileChange}
                              required
                              disabled
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={profileData.phone || ''}
                              onChange={handleProfileChange}
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label>Username (Slug)</Form.Label>
                        <Form.Control
                          type="text"
                          name="slug"
                          value={profileData.slug || ''}
                          onChange={handleProfileChange}
                          placeholder="your-username"
                        />
                        <Form.Text className="text-muted">
                          Your profile will be at: {window.location.origin}/user/{profileData.slug || 'your-username'}
                        </Form.Text>
                      </Form.Group>
                    </>
                  ) : (
                    // Company Profile Fields
                    <>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Company Name *</Form.Label>
                            <Form.Control
                              type="text"
                              name="companyName"
                              value={profileData.companyName || ''}
                              onChange={handleProfileChange}
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email Address</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={profileData.email || ''}
                              onChange={handleProfileChange}
                              disabled
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={profileData.phone || ''}
                              onChange={handleProfileChange}
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Website</Form.Label>
                            <Form.Control
                              type="url"
                              name="website"
                              value={profileData.website || ''}
                              onChange={handleProfileChange}
                              placeholder="https://yourcompany.com"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label>Business Address</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          name="address"
                          value={profileData.address || ''}
                          onChange={handleProfileChange}
                          placeholder="Enter your business address"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Company Slug</Form.Label>
                        <Form.Control
                          type="text"
                          name="slug"
                          value={profileData.slug || ''}
                          onChange={handleProfileChange}
                          placeholder="your-company-name"
                        />
                        <Form.Text className="text-muted">
                          Your profile will be at: {window.location.origin}/company/{profileData.slug || 'your-company-name'}
                        </Form.Text>
                      </Form.Group>
                    </>
                  )}

                  {/* <Form.Group className="mb-4">
                      <Form.Label>Bio</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="bio"
                        value={profileData.bio}
                        onChange={handleProfileChange}
                        placeholder="Tell us about yourself, your skills, and experience..."
                      />
                      <Form.Text className="text-muted">
                        {profileData.bio.length}/500 characters • This will be
                        visible on your public profile
                      </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <Form.Label>Skills & Expertise</Form.Label>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => setIsEditingSkills(!isEditingSkills)}>
                          <Pencil size={14} className="me-1" />
                          {isEditingSkills ? "Done Editing" : "Edit Skills"}
                        </Button>
                      </div>

                      {isEditingSkills ? (
                        <>
                          <InputGroup className="mb-2">
                            <Form.Control
                              type="text"
                              value={newSkill}
                              onChange={(e) => setNewSkill(e.target.value)}
                              onKeyPress={handleKeyPress}
                              placeholder="Add a skill"
                            />
                            <Button
                              variant="outline-primary"
                              onClick={addSkill}>
                              <Plus size={16} />
                            </Button>
                          </InputGroup>
                          <div className="d-flex flex-wrap gap-2">
                            {profileData.skills.map((skill, index) => (
                              <Badge
                                key={index}
                                bg="primary"
                                className="d-flex align-items-center py-2">
                                {skill}
                                <Button
                                  variant="link"
                                  className="text-white p-0 ms-1"
                                  style={{ lineHeight: 1 }}
                                  onClick={() => removeSkill(skill)}>
                                  &times;
                                </Button>
                              </Badge>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div className="d-flex flex-wrap gap-2">
                          {profileData.skills.map((skill, index) => (
                            <Badge
                              key={index}
                              bg="light"
                              text="dark"
                              className="px-2 py-1">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </Form.Group> */}

                  <div className="d-flex gap-2">
                    <Button 
                      variant="primary" 
                      type="submit"
                      disabled={updating}
                    >
                      {updating ? (
                        <>
                          <Spinner size="sm" className="me-2" />
                          Saving...
                        </>
                      ) : (
                        'Save Changes'
                      )}
                    </Button>
                    <Button
                      variant="outline-secondary"
                      onClick={() => {
                        fetchProfile();
                        showInfo("Changes reverted");
                      }}
                      disabled={updating}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>

                {/* Social Links Tab */}
                {/* {activeTab === "social" && (
                  <Form onSubmit={saveSocialLinks}>
                    <Form.Group className="mb-3">
                      <Form.Label className="d-flex align-items-center">
                        <Linkedin className="me-2 text-primary" size={18} />
                        LinkedIn URL
                      </Form.Label>
                      <InputGroup>
                        <Form.Control
                          type="url"
                          name="linkedin"
                          value={socialLinks.linkedin}
                          onChange={handleSocialLinksChange}
                          placeholder="https://linkedin.com/in/yourname"
                        />
                        {socialLinks.linkedin && (
                          <Button
                            variant="outline-secondary"
                            as="a"
                            href={socialLinks.linkedin}
                            target="_blank">
                            <BoxArrowUpRight size={16} />
                          </Button>
                        )}
                      </InputGroup>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="d-flex align-items-center">
                        <Github className="me-2" size={18} />
                        GitHub URL
                      </Form.Label>
                      <InputGroup>
                        <Form.Control
                          type="url"
                          name="github"
                          value={socialLinks.github}
                          onChange={handleSocialLinksChange}
                          placeholder="https://github.com/yourusername"
                        />
                        {socialLinks.github && (
                          <Button
                            variant="outline-secondary"
                            as="a"
                            href={socialLinks.github}
                            target="_blank">
                            <BoxArrowUpRight size={16} />
                          </Button>
                        )}
                      </InputGroup>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="d-flex align-items-center">
                        <Twitter className="me-2 text-info" size={18} />
                        Twitter URL
                      </Form.Label>
                      <InputGroup>
                        <Form.Control
                          type="url"
                          name="twitter"
                          value={socialLinks.twitter}
                          onChange={handleSocialLinksChange}
                          placeholder="https://twitter.com/yourusername"
                        />
                        {socialLinks.twitter && (
                          <Button
                            variant="outline-secondary"
                            as="a"
                            href={socialLinks.twitter}
                            target="_blank">
                            <BoxArrowUpRight size={16} />
                          </Button>
                        )}
                      </InputGroup>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="d-flex align-items-center">
                        <Globe className="me-2 text-success" size={18} />
                        Portfolio Website
                      </Form.Label>
                      <InputGroup>
                        <Form.Control
                          type="url"
                          name="portfolio"
                          value={socialLinks.portfolio}
                          onChange={handleSocialLinksChange}
                          placeholder="https://yourwebsite.com"
                        />
                        {socialLinks.portfolio && (
                          <Button
                            variant="outline-secondary"
                            as="a"
                            href={socialLinks.portfolio}
                            target="_blank">
                            <BoxArrowUpRight size={16} />
                          </Button>
                        )}
                      </InputGroup>
                    </Form.Group>

                    <div className="d-flex gap-2">
                      <Button variant="primary" type="submit">
                        Save Social Links
                      </Button>
                      <Button
                        variant="outline-secondary"
                        onClick={() => {
                          setSocialLinks({
                            linkedin: "https://linkedin.com/in/johndoe",
                            github: "https://github.com/johndoe",
                            twitter: "https://twitter.com/johndoe",
                            portfolio: "https://johndoe.dev",
                          });
                          showSuccess("Changes reverted");
                        }}>
                        Cancel
                      </Button>
                    </div>
                  </Form>
                )} */}

                {/* Security Tab */}
                {/* {activeTab === "security" && (
                  <div>
                    <Form onSubmit={saveSecurity}>
                      <h6 className="mb-3">Change Password</h6>
                      <Form.Group className="mb-3">
                        <Form.Label>Current Password</Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showPassword ? "text" : "password"}
                            name="currentPassword"
                            value={securityData.currentPassword}
                            onChange={handleSecurityChange}
                            placeholder="Enter current password"
                          />
                          <Button
                            variant="outline-secondary"
                            onClick={togglePasswordVisibility}>
                            {showPassword ? (
                              <EyeSlash size={16} />
                            ) : (
                              <Eye size={16} />
                            )}
                          </Button>
                        </InputGroup>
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
                          Password must be at least 8 characters long with
                          uppercase, lowercase, and numbers
                        </Form.Text>
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label>Confirm New Password</Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            value={securityData.confirmPassword}
                            onChange={handleSecurityChange}
                            placeholder="Confirm new password"
                          />
                          <Button
                            variant="outline-secondary"
                            onClick={toggleConfirmPasswordVisibility}>
                            {showConfirmPassword ? (
                              <EyeSlash size={16} />
                            ) : (
                              <Eye size={16} />
                            )}
                          </Button>
                        </InputGroup>
                      </Form.Group>

                      <div className="d-flex gap-2">
                        <Button variant="primary" type="submit">
                          Update Password
                        </Button>
                        <Button
                          variant="outline-secondary"
                          onClick={() => {
                            setSecurityData({
                              currentPassword: "",
                              newPassword: "",
                              confirmPassword: "",
                            });
                            showInfo("Changes reverted");
                          }}>
                          Cancel
                        </Button>
                      </div>
                    </Form>

                    <hr className="my-4" />

                    <h6 className="mb-3">Security Settings</h6>
                    <ListGroup variant="flush">
                      <ListGroup.Item className="px-0 d-flex justify-content-between align-items-center">
                        <div>
                          <div className="fw-medium">
                            Two-Factor Authentication
                          </div>
                          <div className="text-muted small">
                            Add an extra layer of security to your account
                          </div>
                        </div>
                        <Form.Check
                          type="switch"
                          checked={twoFactorEnabled}
                          onChange={toggleTwoFactor}
                        />
                      </ListGroup.Item>
                      <ListGroup.Item className="px-0 d-flex justify-content-between align-items-center">
                        <div>
                          <div className="fw-medium">Login Activity</div>
                          <div className="text-muted small">
                            View your recent login history
                          </div>
                        </div>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={viewLoginActivity}>
                          View
                        </Button>
                      </ListGroup.Item>
                    </ListGroup>

                    <hr className="my-4" />

                    <h6 className="mb-3 text-danger">Danger Zone</h6>
                    <Card border="danger">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <div className="fw-medium">Delete Account</div>
                            <div className="text-muted small">
                              Permanently delete your account and all data
                            </div>
                          </div>
                          <Button
                            variant="outline-danger"
                            onClick={() => setShowDeleteModal(true)}>
                            <Trash size={16} className="me-1" />
                            Delete Account
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </div>
                )} */}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Delete Account Modal */}
        <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Delete Account</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>
              Are you sure you want to delete your account? This action cannot
              be undone.
            </p>
            <p className="text-danger">
              All your data, including recommendations, will be permanently
              deleted.
            </p>
            <Form.Group className="mb-3">
              <Form.Label>Enter your password to confirm</Form.Label>
              <Form.Control type="password" placeholder="Your password" />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={deleteAccount}>
              Delete My Account
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
