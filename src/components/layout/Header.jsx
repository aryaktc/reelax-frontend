import React from 'react';
import IconButton from '../common/IconButton.jsx';
import SearchInput from '../common/SearchInput.jsx';
import { BellIcon, CrownIcon, MenuIcon, PlusIcon, UserIcon } from '../common/Icons.jsx';

export default function Header() {
  return (
    <header className="topbar">
      <SearchInput placeholder="Find influencers to collaborate with" />
      <nav className="topbar-actions" aria-label="Primary actions">
        <button className="upgrade-button" type="button">
          <CrownIcon />
          Upgrade
        </button>
        <button className="campaign-button" type="button">
          <PlusIcon />
          Create Campaign
        </button>
        <div className="user-cluster" aria-label="Account menu">
          <span className="avatar">
            <UserIcon />
          </span>
          <IconButton label="Notifications" size="small">
            <BellIcon />
          </IconButton>
          <IconButton label="Menu" size="small">
            <MenuIcon />
          </IconButton>
        </div>
      </nav>
    </header>
  );
}
