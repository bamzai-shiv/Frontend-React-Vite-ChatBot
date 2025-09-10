import React from 'react';

function Sidebar({ collapsed, open, toggleSidebar, toggleTheme, theme }) {
  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''} ${open ? 'open' : ''}`} id="sidebar">
      <div className="sidebar-header">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          <i className={`fas ${collapsed ? 'fa-chevron-right' : 'fa-bars'}`}></i>
        </button>
      </div>

      <a href="#" className="menu-item active" data-page="home">
        <div className="menu"><i className="fas fa-home" style={{ color: 'white' }}></i></div>
        <div className="menu-text" style={{ color: 'white' }}>Home</div>
      </a>
      
      <div className="sidebar-footer">
        <a href="help.html" className="menu-item" data-page="help">
          <div className="menu-icon"><i className="fas fa-question-circle"></i></div>
          <div className="menu-text">Help</div>
        </a>
        <a href="#" className="menu-item" data-page="settings">
          <div className="dropdown-item" onClick={toggleTheme}>
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
        </a>
      </div>
    </div>
  );
}

export default Sidebar;