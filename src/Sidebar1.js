import React, { useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import './Sidebar.css';  

ChartJS.register(ArcElement, Tooltip, Legend);


const translations = {
  en: {
    title: 'Hello',
    studentDetails: 'Student Details',
    name: 'Name',
    class: 'Class',
    parent: 'Parent Name',
    school: 'School Name',
    percentage: 'Percentage',
    feedback: 'Teacher Feedback',
    performance: 'Performance',
    topicNote: 'Needs practice in:',
    toggleLang: 'Language',
  },
  hi: {
    title: 'नमस्ते',
    studentDetails: 'छात्र विवरण',
    name: 'नाम',
    class: 'कक्षा',
    parent: 'अभिभावक का नाम',
    school: 'विद्यालय का नाम',
    percentage: 'प्रतिशत',
    feedback: 'शिक्षक की प्रतिक्रिया',
    performance: 'प्रदर्शन',
    topicNote: 'अभ्यास की आवश्यकता:',
    toggleLang: 'भाषा',
  },
  pa: {
    title: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',
    studentDetails: 'ਵਿਦਿਆਰਥੀ ਵੇਰਵਾ',
    name: 'ਨਾਮ',
    class: 'ਕਲਾਸ',
    parent: 'ਮਾਪੇ ਦਾ ਨਾਮ',
    school: 'ਸਕੂਲ ਦਾ ਨਾਮ',
    percentage: 'ਫੀਸਦੀ',
    feedback: 'ਅਧਿਆਪਕ ਦੀ ਰਾਏ',
    performance: 'ਕਾਰਗੁਜ਼ਾਰੀ',
    topicNote: 'ਅਧਿਕ ਅਭਿਆਸ ਦੀ ਲੋੜ:',
    toggleLang: 'ਭਾਸ਼ਾ',
  },
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [language, setLanguage] = useState('en');
  const t = translations[language];

  const student = {
    name: 'Aarav Sharma',
    class: '5th',
    parent: 'Meena Sharma',
    school: 'Green Valley Public School',
    percentage: '82%',
    feedback: 'Scope for improvement',
  };

  const subjects = {
    English: { easy: 10, medium: 5, hard: 2, topic: 'Grammar' },
    Math: { easy: 8, medium: 6, hard: 4, topic: 'Fractions' },
    Hindi: { easy: 9, medium: 3, hard: 1, topic: 'Sandhi' },
  };

  const chartData = (subject) => ({
    labels: ['Easy', 'Medium', 'Hard'],
    datasets: [
      {
        data: [subject.easy, subject.medium, subject.hard],
        backgroundColor: ['#4caf50', '#ff9800', '#f44336'],
      },
    ],
  });

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={toggleSidebar}>×</button>
      <h2>{t.title}</h2>

      <section>
        <h3>{t.studentDetails}</h3>
        <p><strong>{t.name}:</strong> {student.name}</p>
        <p><strong>{t.class}:</strong> {student.class}</p>
        <p><strong>{t.parent}:</strong> {student.parent}</p>
        <p><strong>{t.school}:</strong> {student.school}</p>
        <p><strong>{t.percentage}:</strong> {student.percentage}</p>
        <p><strong>{t.feedback}:</strong> {student.feedback}</p>
      </section>

      <section>
        <h3>{t.performance}</h3>
        {Object.entries(subjects).map(([subject, data]) => (
          <div key={subject} className="chart-block">
            <h4>{subject}</h4>
            <Pie data={chartData(data)} />
            <p>{t.topicNote} <strong>{data.topic}</strong></p>
          </div>
        ))}
      </section>

      <section className="language-toggle">
        <h4>{t.toggleLang}</h4>
        <button onClick={() => setLanguage('en')}>English</button>
        <button onClick={() => setLanguage('hi')}>हिन्दी</button>
        <button onClick={() => setLanguage('pa')}>ਪੰਜਾਬੀ</button>
      </section>
    </div>
  );
};

export default Sidebar;