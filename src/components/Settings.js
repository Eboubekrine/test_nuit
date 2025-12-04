import React, { useRef } from 'react';
import { Download, Upload, Moon, Sun } from 'lucide-react';

const Settings = ({ students, setStudents, toggleTheme, isDarkMode }) => {
  const fileInputRef = useRef(null);

  // Export Data
  const handleExport = () => {
    const dataStr = JSON.stringify(students, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `galaxy_data_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Import Data
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        if (Array.isArray(importedData)) {
          setStudents(importedData);
          alert("✅ Données importées avec succès !");
        } else {
          alert("❌ Format JSON invalide.");
        }
      } catch (err) {
        alert("❌ Erreur de lecture du fichier.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="card fade-in settings-panel">
      <h2>⚙️ Paramètres & Sauvegarde</h2>
      
      <div className="setting-item">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {isDarkMode ? <Moon size={24} color="#6366f1" /> : <Sun size={24} color="#f59e0b" />}
          <div>
            <h3>Mode Apparence</h3>
            <p>Basculer entre mode Nuit / Jour</p>
          </div>
        </div>
        <button onClick={toggleTheme} className="btn-secondary">
          {isDarkMode ? "Passer en Mode Jour ☀️" : "Passer en Mode Nuit 🌑"}
        </button>
      </div>

      <div className="setting-item">
        <div>
          <h3>💾 Exporter les données</h3>
          <p>Sauvegarder l'équipe en fichier JSON</p>
        </div>
        <button onClick={handleExport} className="btn-primary" style={{ width: 'auto' }}>
          <Download size={18} style={{marginRight: 8}}/> Télécharger JSON
        </button>
      </div>

      <div className="setting-item">
        <div>
          <h3>📂 Importer les données</h3>
          <p>Charger une équipe existante</p>
        </div>
        <input 
          type="file" 
          accept=".json" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleImport}
        />
        <button onClick={() => fileInputRef.current.click()} className="btn-secondary">
          <Upload size={18} style={{marginRight: 8}}/> Upload JSON
        </button>
      </div>
    </div>
  );
};

export default Settings;