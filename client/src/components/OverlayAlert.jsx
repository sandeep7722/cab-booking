import React from 'react';

export default function OverlayAlert({ title, message, onClose }) {
  if (!message) return null;

  return (
    <div className="alert-overlay" role="alert" aria-live="assertive">
      <div className="alert-box">
        <div className="alert-title">{title}</div>
        <div className="alert-message">{message}</div>
        <button type="button" className="alert-ok" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}
