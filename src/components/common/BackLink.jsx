import React from 'react';
import { ArrowLeftIcon } from './Icons.jsx';

export default function BackLink({ label }) {
  return (
    <button className="back-link" type="button">
      <ArrowLeftIcon />
      {label}
    </button>
  );
}
