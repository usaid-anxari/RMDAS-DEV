import React, { useState } from "react";
import { Button, Spinner, Alert } from "react-bootstrap";
import { Upload, CheckCircle, XCircle } from "react-bootstrap-icons";

const ProfileImage = ({ 
  imageUrl, 
  onImageChange, 
  size = 140, 
  showUploadButton = true,
  className = "",
  editable = true,
  onError = null,
  isLoading = false
}) => {
  const [uploadStatus, setUploadStatus] = useState(null); // null, 'success', or 'error'

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !onImageChange) return;
    
    // Reset status
    setUploadStatus(null);
    
    // Validate file size
    if (file.size > 5 * 1024 * 1024) {
      const errorMsg = "Image size must be less than 5MB";
      setUploadStatus('error');
      if (onError) onError(errorMsg);
      return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      const errorMsg = "Please select an image file";
      setUploadStatus('error');
      if (onError) onError(errorMsg);
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageChange(e.target.result);
      setUploadStatus('success');
      
      // Auto-clear success status after 2 seconds
      setTimeout(() => setUploadStatus(null), 2000);
    };
    
    reader.onerror = () => {
      const errorMsg = "Error reading file";
      setUploadStatus('error');
      if (onError) onError(errorMsg);
    };
    
    reader.readAsDataURL(file);
  };

  return (
    <div className={`position-relative d-inline-block ${className}`}>
      <div className="position-relative">
        <img
          src={imageUrl}
          alt="Profile"
          className="rounded-circle shadow"
          width={size}
          height={size}
          style={{ objectFit: 'cover', opacity: isLoading ? 0.7 : 1 }}
        />
        
        {isLoading && (
          <div className="position-absolute top-50 start-50 translate-middle">
            <Spinner animation="border" variant="primary" />
          </div>
        )}
        
        {uploadStatus === 'success' && (
          <div className="position-absolute top-0 end-0 translate-middle">
            <CheckCircle size={20} className="text-success bg-white rounded-circle" />
          </div>
        )}
        
        {uploadStatus === 'error' && (
          <div className="position-absolute top-0 end-0 translate-middle">
            <XCircle size={20} className="text-danger bg-white rounded-circle" />
          </div>
        )}
      </div>
      
      {showUploadButton && editable && (
        <label htmlFor="profile-image-upload" className="btn btn-primary btn-sm rounded-circle position-absolute bottom-0 end-0 shadow-sm">
          <Upload size={14} />
          <input
            id="profile-image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
            disabled={isLoading}
          />
        </label>
      )}
    </div>
  );
};

export default ProfileImage;