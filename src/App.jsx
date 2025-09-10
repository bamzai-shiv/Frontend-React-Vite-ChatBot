import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChatContainer from './components/ChatContainer';
import './index.css';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  
  // Load saved preferences when component mounts
  useEffect(() => {
    const savedSidebarState = localStorage.getItem('sidebarState');
    if (savedSidebarState === 'collapsed') {
      setSidebarCollapsed(true);
    }
    
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);
  
  const toggleSidebar = () => {
    const newState = !sidebarCollapsed;
    setSidebarCollapsed(newState);
    localStorage.setItem('sidebarState', newState ? 'collapsed' : 'expanded');
  };
  
  const toggleMobileSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  
  const applyTheme = (newTheme) => {
    if (newTheme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
    localStorage.setItem('theme', newTheme);
    setTheme(newTheme);
  };
  
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  };
  
  const handleOverlayClick = () => {
    if (sidebarOpen) {
      setSidebarOpen(false);
    }
  };
  
  return (
    <div className="container">
      <Sidebar 
        collapsed={sidebarCollapsed}
        open={sidebarOpen}
        toggleSidebar={toggleSidebar}
        toggleTheme={toggleTheme}
        theme={theme}
      />
      
      <div className="main-content">
        <Header 
          toggleMobileSidebar={toggleMobileSidebar}
        />
        
        <ChatContainer />
      </div>
      
      <div 
        className={`overlay ${sidebarOpen ? 'active' : ''}`} 
        onClick={handleOverlayClick}
      />
    </div>
  );
}

export default App;