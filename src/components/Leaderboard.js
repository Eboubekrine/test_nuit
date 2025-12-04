// src/components/Leaderboard.js
import React from 'react';
import { calculateXP, getLevel, getRankBadge } from '../utils/gamification';

const Leaderboard = ({ students }) => {
  // ترتيب الطلاب حسب XP
  const sortedStudents = [...students].sort((a, b) => calculateXP(b) - calculateXP(a));

  return (
    <div className="leaderboard-container fade-in">
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>🏆 Classement Galactique</h2>
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rang</th>
              <th>Astronaute</th>
              <th>Niveau</th>
              <th>XP</th>
              <th>Badges</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map((student, index) => {
              const xp = calculateXP(student);
              return (
                <tr key={student.id} className={`rank-${index + 1}`}>
                  <td>{index < 3 ? ['🥇', '🥈', '🥉'][index] : index + 1}</td>
                  <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.5rem' }}>{student.avatar}</span>
                    <div>
                      <strong>{student.name}</strong>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{student.role}</div>
                    </div>
                  </td>
                  <td>
                    <span className="level-badge">Lvl {getLevel(xp)}</span>
                  </td>
                  <td style={{ fontWeight: 'bold', color: '#ec4899' }}>{xp} XP</td>
                  <td>{getRankBadge(index)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;