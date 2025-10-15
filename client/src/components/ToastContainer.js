import React from 'react';
import { Toast, ToastContainer as BootstrapToastContainer } from 'react-bootstrap';
import { useToast } from '../contexts/ToastContext';
import './ToastContainer.css';

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  const getToastVariant = (type) => {
    switch (type) {
      case 'success': return 'success';
      case 'error': return 'danger';
      case 'warning': return 'warning';
      case 'info': return 'info';
      default: return 'light';
    }
  };

  const getToastIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '📢';
    }
  };

  const getToastTitle = (type) => {
    switch (type) {
      case 'success': return 'Success';
      case 'error': return 'Error';
      case 'warning': return 'Warning';
      case 'info': return 'Information';
      default: return 'Notification';
    }
  };

  return (
    <BootstrapToastContainer 
      position="top-end" 
      className="p-3"
      style={{ 
        position: 'fixed', 
        top: '20px', 
        right: '20px', 
        zIndex: 9999,
        maxWidth: '400px'
      }}
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          show={true}
          onClose={() => removeToast(toast.id)}
          bg={getToastVariant(toast.type)}
          className="shadow-lg border-0"
          style={{ minWidth: '300px' }}
        >
          <Toast.Header className="border-0">
            <span className="me-2" style={{ fontSize: '16px' }}>
              {getToastIcon(toast.type)}
            </span>
            <strong className="me-auto">
              {getToastTitle(toast.type)}
            </strong>
            <small className="text-muted">now</small>
          </Toast.Header>
          <Toast.Body 
            className={`${toast.type === 'error' || toast.type === 'success' ? 'text-white' : ''}`}
            style={{ fontSize: '14px', lineHeight: '1.4' }}
          >
            {toast.message}
          </Toast.Body>
        </Toast>
      ))}
      
      <style jsx>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .toast {
          backdrop-filter: blur(10px);
          border-radius: 12px !important;
        }
        
        .toast-header {
          border-radius: 12px 12px 0 0 !important;
          font-weight: 600;
        }
        
        .toast-body {
          border-radius: 0 0 12px 12px !important;
        }
      `}</style>
    </BootstrapToastContainer>
  );
};

export default ToastContainer;