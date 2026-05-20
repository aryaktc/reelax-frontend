import React from 'react';
import { SearchIcon } from './Icons.jsx';

export default function SearchInput({ placeholder }) {
  return (
    <label className="search-field">
      <span className="sr-only">Search</span>
      <input type="search" placeholder={placeholder} />
      <SearchIcon />
    </label>
  );
}
