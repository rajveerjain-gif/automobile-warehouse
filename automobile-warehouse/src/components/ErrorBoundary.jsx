import React, { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  returnToSafety = () => {
    this.setState({ hasError: false });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#fff5f5', borderRadius: '8px', margin: '20px' }}>
          <h2 style={{ color: '#e53e3e' }}>Something went wrong.</h2>
          <p>We hit a bump in the road while fetching your spare parts data.</p>
          <button 
            onClick={this.returnToSafety}
            style={{ padding: '10px 20px', backgroundColor: '#e53e3e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Back to Safe Zone
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Fallback Presenter Component for structural safety
export const ErrorFallback = () => (
  <div style={{ padding: '20px', color: '#721c24', backgroundColor: '#f8d7da', borderRadius: '4px' }}>
    💥 Failed to load this operational layer.
  </div>
);