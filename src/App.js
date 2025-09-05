import React, { useState } from 'react';
import './App.css';
import Sidebar from './Sidebar';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// Helper: convert digits to Hindi/Punjabi numerals
const localizeNumber = (num, lang) => {
  const map = {
    hi: ['०','१','२','३','४','५','६','७','८','९'],
    pa: ['੦','੧','੨','੩','੪','੫','੬','੭','੮','੯']
  };
  if(lang === 'en') return num.toString();
  return num.toString().split('').map(d => map[lang][parseInt(d)] || d).join('');
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(null);
  const [language, setLanguage] = useState('en');
  const [nowPlaying, setNowPlaying] = useState('');

  const translations = {
    en: {
      hello: '👋 Say Hello!',
      studentDetails: 'Student Details',
      performance: 'Performance',
      feedback: 'Teacher Feedback',
      name: 'Name',
      class: 'Class',
      parent: 'Parent',
      school: 'School',
      percentage: 'Percentage',
      english: 'English',
      math: 'Math',
      hindi: 'Hindi',
      easy: 'Easy',
      medium: 'Medium',
      hard: 'Hard',
      teacher: 'Teacher',
      subject: 'Subject',
      remarks: 'Remarks',
      playing: 'Playing',
      student: { name:'Aarav Sharma', class:'5th', parent:'Meena Sharma', school:'Green Valley Public School', percentage:'82%' },
      teachers: [
        {teacher:'Rohini Verma', subject:'Math', remarks:'Good in basics, practice fractions.'},
        {teacher:'Suresh Patel', subject:'English', remarks:'Needs grammar improvement.'},
        {teacher:'Anita Singh', subject:'Hindi', remarks:'Practice Sandhi rules.'}
      ],
      subjects: { English:{easy:10,medium:5,hard:2}, Math:{easy:8,medium:6,hard:4}, Hindi:{easy:9,medium:3,hard:1} }
    },
    hi: {
      hello: '👋 नमस्ते कहो!',
      studentDetails: 'छात्र विवरण',
      performance: 'प्रदर्शन',
      feedback: 'शिक्षक की प्रतिक्रिया',
      name: 'नाम',
      class: 'कक्षा',
      parent: 'अभिभावक',
      school: 'विद्यालय',
      percentage: 'प्रतिशत',
      english: 'अंग्रेज़ी',
      math: 'गणित',
      hindi: 'हिंदी',
      easy: 'आसान',
      medium: 'मध्यम',
      hard: 'कठिन',
      teacher: 'अध्यापक',
      subject: 'विषय',
      remarks: 'टिप्पणी',
      playing: 'चल रहा है',
      student: { name:'आरव शर्मा', class:'५वीं', parent:'मीना शर्मा', school:'ग्रीन वैली पब्लिक स्कूल', percentage:'८२%' },
      teachers: [
        {teacher:'रोहिणी वर्मा', subject:'गणित', remarks:'बुनियादी अच्छी, भिन्नों का अभ्यास करें।'},
        {teacher:'सुरेश पटेल', subject:'अंग्रेज़ी', remarks:'व्याकरण सुधार की आवश्यकता।'},
        {teacher:'अनीता सिंह', subject:'हिंदी', remarks:'संधि नियमों का अभ्यास करें।'}
      ],
      subjects: { English:{easy:10,medium:5,hard:2}, Math:{easy:8,medium:6,hard:4}, Hindi:{easy:9,medium:3,hard:1} }
    },
    pa: {
      hello: '👋 ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਕਹੋ!',
      studentDetails: 'ਵਿਦਿਆਰਥੀ ਵੇਰਵਾ',
      performance: 'ਕਾਰਗੁਜ਼ਾਰੀ',
      feedback: 'ਅਧਿਆਪਕ ਦੀ ਰਾਏ',
      name: 'ਨਾਮ',
      class: 'ਕਲਾਸ',
      parent: 'ਮਾਪੇ',
      school: 'ਸਕੂਲ',
      percentage: 'ਪ੍ਰਤੀਸ਼ਤ',
      english: 'ਅੰਗਰੇਜ਼ੀ',
      math: 'ਗਣਿਤ',
      hindi: 'ਹਿੰਦੀ',
      easy: 'ਆਸਾਨ',
      medium: 'ਦਰਮਿਆਨਾ',
      hard: 'ਕਠਿਨ',
      teacher: 'ਅਧਿਆਪਕ',
      subject: 'ਵਿਸ਼ਾ',
      remarks: 'ਟਿੱਪਣੀ',
      playing: 'ਚੱਲ ਰਿਹਾ ਹੈ',
      student: { name:'ਆਰਵ ਸ਼ਰਮਾ', class:'੫ਵੀਂ', parent:'ਮੀਨਾ ਸ਼ਰਮਾ', school:'ਗ੍ਰੀਨ ਵੇਲੀ ਪਬਲਿਕ ਸਕੂਲ', percentage:'੮੨%' },
      teachers: [
        {teacher:'ਰੋਹਿਨੀ ਵਰਮਾ', subject:'ਗਣਿਤ', remarks:'ਮੁਲ ਭਲਕੇ, ਭਾਗਾਂ ਦਾ ਅਭਿਆਸ ਕਰੋ।'},
        {teacher:'ਸੁਰੇਸ਼ ਪਟੇਲ', subject:'ਅੰਗਰੇਜ਼ੀ', remarks:'ਵਿਆਕਰਣ ਦੀ ਸੁਧਾਰ ਦੀ ਲੋੜ।'},
        {teacher:'ਅਨੀਤਾ ਸਿੰਘ', subject:'ਹਿੰਦੀ', remarks:'ਸੰਧਿ ਨਿਯਮਾਂ ਦਾ ਅਭਿਆਸ ਕਰੋ।'}
      ],
      subjects: { English:{easy:10,medium:5,hard:2}, Math:{easy:8,medium:6,hard:4}, Hindi:{easy:9,medium:3,hard:1} }
    }
  };

  const t = translations[language];

  const chartData = (subject) => ({
    labels: [t.easy, t.medium, t.hard],
    datasets: [{
      data: [subject.easy,subject.medium,subject.hard],
      backgroundColor: ['#FF8C00','#FFA500','#FFD580']
    }]
  });

  const playAudio = (fileName, label) => {
    const audio = new Audio(process.env.PUBLIC_URL + '/' + fileName);
    audio.play();
    setNowPlaying(`${t.playing} ${label}`);
    setTimeout(()=>setNowPlaying(''),2000);
  };

  const handleToggleSidebar = () => {
    if(sidebarOpen) setActiveTab(null);
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="app">
      <Sidebar
        isOpen={sidebarOpen}
        toggleSidebar={handleToggleSidebar}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        translations={translations} // pass translations to sidebar
      />

      <button className={`sidebar-toggle ${sidebarOpen?'shifted':''}`} onClick={handleToggleSidebar}>☰</button>

      <div className={`overlay ${sidebarOpen?'shift-right':''}`}>
          {!activeTab && (
           <div className="hello-box">
             <h1 className="title">{t.hello}</h1>
             <div className="button-container">
                <button onClick={() => playAudio('hello-hindi.mp3','हिन्दी')}>हिन्दी</button>
                <button onClick={() => playAudio('hello-punjabi.mp3','ਪੰਜਾਬੀ')}>ਪੰਜਾਬੀ</button>
             </div>
            {nowPlaying && <div className="now-playing">{nowPlaying}</div>}
          </div>
        )}


        {activeTab==='details' && (
          <div className="content-block">
            <h2>{t.studentDetails}</h2>
              <p><strong>{t.name}:</strong> {t.student.name}</p>
              <p><strong>{t.class}:</strong> {t.student.class}</p>
              <p><strong>{t.parent}:</strong> {t.student.parent}</p>
              <p><strong>{t.school}:</strong> {t.student.school}</p>
              <p><strong>{t.percentage}:</strong> {t.student.percentage}</p>

          </div>
        )}

        {activeTab==='performance' && (
          <div className="content-block">
            <h2>{t.performance}</h2>
            <div className="charts-row">
              {Object.entries(t.subjects).map(([subject,data])=>(
                <div key={subject} className="chart-small">
                  <h4>{t[subject.toLowerCase()]}</h4>
                  <Pie data={chartData(data)} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab==='feedback' && (
          <div className="content-block">
            <h2>{t.feedback}</h2>
            {t.teachers.map((fb,idx)=>(
              <div key={idx} className="feedback-block">
                <p><strong>{t.teacher}:</strong> {fb.teacher}</p>
                <p><strong>{t.subject}:</strong> {fb.subject}</p>
                <p><strong>{t.remarks}:</strong> {fb.remarks}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
