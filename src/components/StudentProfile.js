// src/components/StudentProfile.js
import React, { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { X, Download, Share2 } from 'lucide-react';
import { calculateXP, getLevel } from '../utils/gamification';

const StudentProfile = ({ student, onClose }) => {
  const profileRef = useRef();

  // وظيفة تحميل PDF
  const downloadPDF = () => {
    const input = profileRef.current;
    html2canvas(input, { backgroundColor: '#0f172a', scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`CESI_Profile_${student.name}.pdf`);
    });
  };

  if (!student) return null;
  const xp = calculateXP(student);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}><X /></button>
        
        <div ref={profileRef} className="profile-printable">
          {/* Header */}
          <div className="profile-header">
            <div className="profile-avatar">{student.avatar}</div>
            <div>
              <h2>{student.name}</h2>
              <p className="profile-role">{student.role}</p>
              <div className="xp-bar-container">
                <div className="xp-bar" style={{ width: `${(xp % 50) * 2}%` }}></div>
                <span className="xp-text">Lvl {getLevel(xp)} - {xp} XP</span>
              </div>
            </div>
            <div className="qr-section">
              <QRCodeCanvas value={`https://cesi-galaxy.vercel.app/student/${student.id}`} size={80} bgColor="#ffffff" fgColor="#000000" style={{border: '4px solid white', borderRadius: '8px'}}/>
            </div>
          </div>

          <div className="profile-body">
            <div className="profile-section">
              <h3>🛠 Compétences</h3>
              <div className="tags-cloud">
                {student.skills.map(s => <span key={s} className="pill">{s}</span>)}
              </div>
            </div>

            <div className="profile-section">
              <h3>🧪 Projet Actuel</h3>
              <p className="project-box">
                {student.project === 'Confidentiel' ? '🔒 Projet Confidentiel' : student.project}
              </p>
            </div>

            <div className="profile-section">
              <h3>🏅 Badges</h3>
              <span className="badge-pill">{student.badge}</span>
              {xp > 100 && <span className="badge-pill">🔥 Super Star</span>}
            </div>
          </div>

          <div className="profile-footer">
            <p>Généré par CESI Talent Galaxy 🌌</p>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={downloadPDF}>
            <Download size={18} /> Exporter PDF
          </button>
          <button className="btn-primary" onClick={() => alert("Lien copié !")}>
            <Share2 size={18} /> Partager
          </button>
        </div>

      </div>
    </div>
  );
};

export default StudentProfile;