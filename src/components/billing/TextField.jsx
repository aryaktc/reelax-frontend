import React from 'react';

export default function TextField({ label, value, placeholder, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} placeholder={placeholder} onChange={onChange} />
    </label>
  );
}
