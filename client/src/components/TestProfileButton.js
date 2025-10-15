import React, { useState } from 'react';
import { useProfileApi } from '../api/profileApi';
import { Button } from 'react-bootstrap';

const TestProfileButton = () => {
  const { getMe } = useProfileApi();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await getMe();
      console.log('✅ Profile data:', response);
      setData(response);
    } catch (err) {
      console.error('❌ Error fetching profile:', err);
      setError(err.response?.data || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center mt-5">
      <Button variant="primary" onClick={handleClick} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch Profile (/api/profile/me)'}
      </Button>

      <div className="mt-3 text-start" style={{ maxWidth: '600px', margin: '0 auto' }}>
        {data && (
          <pre
            style={{
              background: '#f8f9fa',
              padding: '10px',
              borderRadius: '6px',
              overflowX: 'auto',
              textAlign: 'left',
            }}
          >
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
        {error && (
          <pre
            style={{
              background: '#fee',
              padding: '10px',
              borderRadius: '6px',
              overflowX: 'auto',
              textAlign: 'left',
              color: '#b00',
            }}
          >
            {JSON.stringify(error, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
};

export default TestProfileButton;
