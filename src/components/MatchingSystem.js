import React, { useState } from 'react';
import { findMatches, getAvatarUrl } from '../utils/aiLogic';

const MatchingSystem = ({ students }) => {
  const [selectedId, setSelectedId] = useState('');
  const [matches, setMatches] = useState([]);

  const handleSelect = (e) => {
    const id = parseInt(e.target.value);
    setSelectedId(id);
    const student = students.find(s => s.id === id);
    if (student) {
      setMatches(findMatches(student, students));
    }
  };

  return (
    <div className="card fade-in">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>🤝 Système de Compatibilité (AI)</h2>
      <p style={{ textAlign: 'center', color: '#94a3b8' }}>Trouvez le coéquipier idéal basé sur vos compétences.</p>

      <div style={{ maxWidth: '400px', margin: '0 auto 30px' }}>
        <label>Sélectionnez votre profil :</label>
        <select onChange={handleSelect} value={selectedId} style={{ marginTop: '10px' }}>
          <option value="">-- Choisir un astronaute --</option>
          {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      <div className="matches-grid">
        {selectedId && matches.length === 0 && <p style={{textAlign:'center'}}>Aucun profil trouvé...</p>}
        
        {matches.map((match, idx) => (
          <div key={match.id} className="match-card" style={{ animationDelay: `${idx * 0.2}s` }}>
            <div className="match-percent">{match.matchPercent}% Compatible</div>
            <img src={getAvatarUrl(match.name)} alt="avatar" className="match-avatar" />
            <h3>{match.name}</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{match.role}</p>
            
            <div className="common-skills">
              {match.commonSkills.length > 0 ? (
                match.commonSkills.map(s => <span key={s} className="pill small">🔗 {s}</span>)
              ) : (
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Aucune compétence commune, mais des rôles complémentaires !</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchingSystem;