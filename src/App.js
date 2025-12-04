// src/App.js (Updated)
import React, { useState, useEffect } from 'react';
import './App.css';
import { LayoutDashboard, Users, Map, PlusCircle, Settings as SettingsIcon, Heart, Maximize2, Minimize2 } from 'lucide-react';

import StudentForm from './components/StudentForm';
import GalaxyMap from './components/GalaxyMap';
import StudentList from './components/StudentList';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import StudentProfile from './components/StudentProfile';
import MatchingSystem from './components/MatchingSystem'; // New
import Settings from './components/Settings'; // New
import { getAvatarUrl, checkAchievements } from './utils/aiLogic';

const initialStudents = [
  { id: 1, name: "Lucas", role: "Dev Frontend", skills: ["React", "CSS", "Figma"], project: "Portfolio 3D", badge: "Artiste 🎨", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas" },
  { id: 2, name: "Emma", role: "Data Scientist", skills: ["Python", "SQL", "AI"], project: "Traffic Predictor", badge: "Cerveau 🧠", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" }
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [view, setView] = useState('map'); 
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [filterSkill, setFilterSkill] = useState(null);
  const [presentationMode, setPresentationMode] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cesi_galaxy_data');
    if (saved) setStudents(JSON.parse(saved));
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('cesi_galaxy_data', JSON.stringify(students));
  }, [students]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('light-mode');
  };

  const addStudent = (data) => {
    const skillsArray = data.skillsString.split(',').map(s => s.trim()).filter(s => s !== "");
    // Use AI Logic for Achievements
    const tempStudent = { skills: skillsArray, project: data.project };
    const achievements = checkAchievements(tempStudent);

    const newStudent = {
      id: Date.now(),
      name: data.name,
      role: data.role,
      skills: skillsArray,
      project: data.project,
      badge: achievements[0] || "Recrue 🚀",
      avatar: getAvatarUrl(data.name)
    };
    setStudents([newStudent, ...students]);
    setView('map');
  };

  return (
    <div className={`App ${isDarkMode ? 'dark' : 'light'} ${presentationMode ? 'presentation' : ''}`}>
      
      {!presentationMode && (
        <div className="sidebar">
          <div className="logo">🌌 CESI <span style={{fontSize:'0.8rem', color:'var(--accent)'}}>v2.0</span></div>
          <nav>
            <button className={view === 'map' ? 'active' : ''} onClick={() => setView('map')}><Map size={20} /> Galaxie</button>
            <button className={view === 'dashboard' ? 'active' : ''} onClick={() => setView('dashboard')}><LayoutDashboard size={20} /> Analytics</button>
            <button className={view === 'leaderboard' ? 'active' : ''} onClick={() => setView('leaderboard')}><Users size={20} /> Classement</button>
            <button className={view === 'matching' ? 'active' : ''} onClick={() => setView('matching')}><Heart size={20} /> Matching AI</button>
            <button className={view === 'add' ? 'active' : ''} onClick={() => setView('add')}><PlusCircle size={20} /> Ajouter</button>
            <div className="divider"></div>
            <button className={view === 'settings' ? 'active' : ''} onClick={() => setView('settings')}><SettingsIcon size={20} /> Paramètres</button>
          </nav>
          
          <div className="sidebar-footer">
             <button onClick={() => setPresentationMode(true)} className="btn-glass">
               <Maximize2 size={16}/> Mode Présentation
             </button>
          </div>
        </div>
      )}

      {presentationMode && (
        <button className="exit-present-btn" onClick={() => setPresentationMode(false)}>
          <Minimize2 size={24} />
        </button>
      )}

      <div className="main-content">
        {!presentationMode && (
          <header className="top-header">
            <h1>CESI Talent Galaxy 🌌</h1>
            <div className="user-info">
              <span>{students.length} Astronautes</span>
            </div>
          </header>
        )}

        <div className={`content-area ${presentationMode ? 'full-screen' : ''}`}>
          {view === 'map' && (
            <>
              <GalaxyMap students={students} onFilter={setFilterSkill} activeFilter={filterSkill} />
              <StudentList students={students} filter={filterSkill} onSelectStudent={setSelectedStudent} />
            </>
          )}

          {view === 'dashboard' && <Dashboard students={students} />}
          {view === 'leaderboard' && <Leaderboard students={students} />}
          {view === 'matching' && <MatchingSystem students={students} />}
          {view === 'settings' && <Settings students={students} setStudents={setStudents} toggleTheme={toggleTheme} isDarkMode={isDarkMode} />}
          {view === 'add' && <StudentForm onAddStudent={addStudent} />}
        </div>
      </div>

      {selectedStudent && (
        <StudentProfile student={selectedStudent} onClose={() => setSelectedStudent(null)} />
      )}
    </div>
  );
}

export default App;