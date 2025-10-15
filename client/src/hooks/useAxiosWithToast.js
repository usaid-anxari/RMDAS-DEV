import { useEffect } from 'react';
import useAxios from '../api/axiosClient';
import { useToast } from '../contexts/ToastContext';

export const useAxiosWithToast = () => {
  const api = useAxios();
  const { showError, showSuccess } = useToast();

  useEffect(() => {
    // Response interceptor for success messages
    const responseInterceptor = api.interceptors.response.use(
      (response) => {
        // Show success toast for specific successful operations
        if (response.config.showSuccessToast) {
          showSuccess(response.config.successMessage || 'Operation completed successfully!');
        }
        return response;
      },
      (error) => {
        // Handle different types of errors with appropriate toast messages
        if (error.response) {
          const status = error.response.status;
          const message = error.response.data?.message || error.message;
          
          switch (status) {
            case 400:
              showError(`Bad Request: ${message}`);
              break;
            case 401:
              showError('Authentication failed. Please log in again.');
              break;
            case 403:
              showError('Access denied. You don\'t have permission for this action.');
              break;
            case 404:
              showError('Resource not found.');
              break;
            case 409:
              showError(`Conflict: ${message}`);
              break;
            case 422:
              showError(`Validation Error: ${message}`);
              break;
            case 500:
              showError('Server error. Please try again later.');
              break;
            default:
              showError(`Error: ${message}`);
          }
        } else if (error.request) {
          showError('Network error. Please check your connection.');
        } else {
          showError('An unexpected error occurred.');
        }
        
        return Promise.reject(error);
      }
    );

    // Cleanup interceptor on unmount
    return () => {
      api.interceptors.response.eject(responseInterceptor);
    };
  }, [api, showError, showSuccess]);

  // Enhanced API methods with toast options
  const apiWithToast = {
    ...api,
    
    // GET with optional success toast
    getWithToast: (url, config = {}) => {
      return api.get(url, {
        ...config,
        showSuccessToast: config.showSuccessToast,
        successMessage: config.successMessage
      });
    },
    
    // POST with optional success toast
    postWithToast: (url, data, config = {}) => {
      return api.post(url, data, {
        ...config,
        showSuccessToast: config.showSuccessToast,
        successMessage: config.successMessage
      });
    },
    
    // PUT with optional success toast
    putWithToast: (url, data, config = {}) => {
      return api.put(url, data, {
        ...config,
        showSuccessToast: config.showSuccessToast,
        successMessage: config.successMessage
      });
    },
    
    // DELETE with optional success toast
    deleteWithToast: (url, config = {}) => {
      return api.delete(url, {
        ...config,
        showSuccessToast: config.showSuccessToast,
        successMessage: config.successMessage
      });
    }
  };

  return apiWithToast;
};