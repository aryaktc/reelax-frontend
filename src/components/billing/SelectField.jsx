import React from 'react';

export default function SelectField({ label, value, placeholder, options, onChange }) {
  return (
    <label className="field select-field">
      <span>{label}</span>
      <select value={value} onChange={onChange}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
