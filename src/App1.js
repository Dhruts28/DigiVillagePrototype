import React, { useState } from 'react';
import './App.css';
import Sidebar from './Sidebar.js';

function App() {
  const [nowPlaying, setNowPlaying] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const playAudio = (fileName, label) => {
    const audio = new Audio(process.env.PUBLIC_URL + '/' + fileName);
    audio.play();
    setNowPlaying(label);
    setTimeout(() => setNowPlaying(''), 2000);
  };

  return (
    <div className="app">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>

      <div className="overlay">
        <h1 className="title">👋 Say Hello!</h1>
        <div className="button-container">
          <button onClick={() => playAudio('hello-hindi.mp3', 'Playing Hindi')}>हिन्दी</button>
          <button onClick={() => playAudio('hello-punjabi.mp3', 'Playing Punjabi')}>ਪੰਜਾਬੀ</button>
        </div>
        {nowPlaying && <div className="now-playing">{nowPlaying}</div>}
      </div>
    </div>
  );
}

export default App;