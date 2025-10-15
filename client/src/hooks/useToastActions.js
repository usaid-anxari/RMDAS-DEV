import { useToast } from '../contexts/ToastContext';

export const useToastActions = () => {
  const { showSuccess, showError, showWarning, showInfo } = useToast();

  // Common toast messages for different actions
  const toastActions = {
    // Authentication
    loginSuccess: () => showSuccess("🎉 Welcome back! Login successful"),
    loginError: () => showError("❌ Login failed. Please check your credentials"),
    logoutSuccess: () => showInfo("👋 You've been logged out successfully"),
    signupSuccess: () => showSuccess("🎊 Account created successfully! Welcome to Recommendas"),
    
    // Profile actions
    profileSaved: () => showSuccess("💾 Profile updated successfully!"),
    profileImageUpdated: () => showSuccess("🖼️ Profile image updated!"),
    profileError: () => showError("Failed to update profile. Please try again"),
    
    // Recommendations
    recommendationSent: () => showSuccess("📧 Recommendation request sent successfully!"),
    recommendationSaved: () => showSuccess("💾 Recommendation saved as draft"),
    recommendationSubmitted: () => showSuccess("✅ Recommendation submitted successfully!"),
    recommendationError: () => showError("Failed to process recommendation. Please try again"),
    
    // Invitations
    invitationSent: () => showSuccess("📨 Invitation sent successfully!"),
    invitationError: () => showError("Failed to send invitation. Please try again"),
    
    // File operations
    fileUploaded: () => showSuccess("📁 File uploaded successfully!"),
    fileDownloaded: () => showSuccess("⬇️ File downloaded successfully!"),
    fileError: () => showError("File operation failed. Please try again"),
    
    // Copy actions
    linkCopied: () => showSuccess("🔗 Link copied to clipboard!"),
    textCopied: () => showSuccess("📋 Text copied to clipboard!"),
    
    // Form validations
    formValidationError: () => showWarning("⚠️ Please fill in all required fields correctly"),
    passwordMismatch: () => showError("🔒 Passwords don't match"),
    weakPassword: () => showWarning("🔐 Password should be at least 8 characters long"),
    
    // Network
    networkError: () => showError("🌐 Network error. Please check your connection"),
    serverError: () => showError("🔧 Server error. Please try again later"),
    
    // Generic actions
    saveSuccess: () => showSuccess("💾 Changes saved successfully!"),
    deleteSuccess: () => showSuccess("🗑️ Item deleted successfully!"),
    updateSuccess: () => showSuccess("✅ Updated successfully!"),
    actionCancelled: () => showInfo("❌ Action cancelled"),
    
    // Loading states
    loading: (message = "Loading...") => showInfo(`⏳ ${message}`),
    processing: (message = "Processing...") => showInfo(`⚙️ ${message}`),
    
    // Custom messages
    custom: {
      success: (message) => showSuccess(message),
      error: (message) => showError(message),
      warning: (message) => showWarning(message),
      info: (message) => showInfo(message)
    }
  };

  // Helper function for API call with toast
  const withToast = async (apiCall, options = {}) => {
    const {
      loadingMessage = "Processing...",
      successMessage = "Operation completed successfully!",
      errorMessage = "Operation failed. Please try again.",
      showLoading = true
    } = options;

    try {
      if (showLoading) {
        showInfo(`⏳ ${loadingMessage}`);
      }
      
      const result = await apiCall();
      
      if (successMessage) {
        showSuccess(successMessage);
      }
      
      return result;
    } catch (error) {
      console.error('API call failed:', error);
      
      if (error.response?.status === 401) {
        showError("🔐 Authentication required. Please log in again.");
      } else if (error.response?.status === 403) {
        showError("🚫 Access denied. You don't have permission for this action.");
      } else if (error.response?.status === 404) {
        showError("🔍 Resource not found.");
      } else if (error.response?.status >= 500) {
        showError("🔧 Server error. Please try again later.");
      } else {
        showError(errorMessage);
      }
      
      throw error;
    }
  };

  return {
    ...toastActions,
    withToast
  };
};