import React from 'react';

export default function IconButton({ label, children, size = 'default' }) {
  return (
    <button className={`icon-button icon-button-${size}`} type="button" aria-label={label} title={label}>
      {children}
    </button>
  );
}
