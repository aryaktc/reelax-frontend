import React from 'react';
import Header from './Header.jsx';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <Header />
      {children}
    </div>
  );
}
