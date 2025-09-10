import React from 'react';

function Header({ toggleMobileSidebar }) {
  return (
    <div className="header">
      <div className="mobile-menu-toggle" id="mobileMenuToggle" onClick={toggleMobileSidebar}>
        <i className="fas fa-bars"></i>
      </div>
      <div className="logo-text">
        <img
          src="./CCS LOGO.png"
          style={{ width: '100px', height: 'auto' }}
          alt="CCS Logo"
        />
      </div>
      <div className="header-title">AI Chat</div>
      <div className="header-actions">
        {/* You can add profile or additional action buttons here if needed */}
      </div>
    </div>
  );
}

export default Header;