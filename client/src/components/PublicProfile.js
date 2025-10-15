import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Card, Spinner, Alert, Badge } from 'react-bootstrap';
import useAxios from '../api/axiosClient';

const PublicProfile = ({ type = 'user' }) => {
  const { slug } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const api = useAxios();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const endpoint = type === 'company' ? `/api/company/${slug}` : `/api/user/${slug}`;
        const response = await api.get(endpoint);
        setProfile(response.data);
      } catch (err) {
        setError(err.response?.status === 404 ? 'Profile not found' : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProfile();
    }
  }, [slug, type]);

  if (loading) {
    return (
      <Container className="mt-5">
        <div className="d-flex justify-content-center">
          <Spinner animation="border" variant="primary" />
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  const profileData = profile?.profile;

  return (
    <Container className="mt-5">
      <Card>
        <Card.Body className="text-center p-5">
          <div className="mb-4">
            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" 
                 style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
              {type === 'company' ? '🏢' : '👤'}
            </div>
          </div>
          
          {type === 'company' ? (
            <>
              <h2 className="mb-2">{profileData?.companyName}</h2>
              <Badge bg="success" className="mb-3">Company</Badge>
              {profileData?.email && (
                <p className="text-muted mb-2">
                  <i className="fas fa-envelope me-2"></i>
                  {profileData.email}
                </p>
              )}
              {profileData?.website && (
                <p className="text-muted mb-2">
                  <i className="fas fa-globe me-2"></i>
                  <a href={profileData.website} target="_blank" rel="noopener noreferrer">
                    {profileData.website}
                  </a>
                </p>
              )}
            </>
          ) : (
            <>
              <h2 className="mb-2">
                {profileData?.firstName} {profileData?.lastName}
              </h2>
              <Badge bg="primary" className="mb-3">Individual</Badge>
              {profileData?.jobTitle && (
                <p className="text-muted mb-2">
                  <i className="fas fa-briefcase me-2"></i>
                  {profileData.jobTitle}
                </p>
              )}
            </>
          )}
          
          <div className="mt-4">
            <p className="text-muted">
              This is a public profile page. Contact this {type} for recommendation requests.
            </p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PublicProfile;