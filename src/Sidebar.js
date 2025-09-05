import React from 'react';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar, setActiveTab, language, setLanguage, translations }) => {
  const t = translations[language];

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <nav className="sidebar-tabs">
        <button onClick={() => setActiveTab('details')}>{t.studentDetails}</button>
        <button onClick={() => setActiveTab('performance')}>{t.performance}</button>
        <button onClick={() => setActiveTab('feedback')}>{t.feedback}</button>
      </nav>

      <div className="language-toggle">
        <h4>Language</h4>
        <button className={language==='en'?'active-lang':''} onClick={() => setLanguage('en')}>English</button>
        <button className={language==='hi'?'active-lang':''} onClick={() => setLanguage('hi')}>हिन्दी</button>
        <button className={language==='pa'?'active-lang':''} onClick={() => setLanguage('pa')}>ਪੰਜਾਬੀ</button>
      </div>

      <button className="sidebar-close" onClick={toggleSidebar}>Close</button>
    </div>
  );
};

export default Sidebar;
