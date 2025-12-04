// src/components/StudentForm.js
import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { detectRoleAI } from '../utils/aiLogic';

const StudentForm = ({ onAddStudent }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    skills: '',
    project: ''
  });

  // تحديث البيانات عند الكتابة
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // وظيفة الذكاء الاصطناعي لتعبئة الدور تلقائياً
  const handleAutoFill = () => {
    if (!formData.skills) {
      alert("Veuillez d'abord entrer des compétences !");
      return;
    }
    const detectedRole = detectRoleAI(formData.skills);
    setFormData(prev => ({ ...prev, role: detectedRole }));
  };

  // إرسال النموذج
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.skills) return;

    onAddStudent({
      name: formData.name,
      role: formData.role || "Moussaillon CESI",
      skillsString: formData.skills,
      project: formData.project || "Confidentiel"
    });

    // تصفير الحقول بعد الإرسال
    setFormData({ name: '', role: '', skills: '', project: '' });
  };

  return (
    <div className="card input-section fade-in">
      <h2 style={{marginTop:0}}>🚀 Embarquement</h2>
      <p style={{color:'#94a3b8', fontSize:'0.9rem', marginBottom:'20px'}}>
        Ajoutez votre profil à la base de données galactique pour la Nuit de l'Info.
      </p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nom de l'astronaute</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="Ex: Thomas Pesquet" 
            required 
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label>Compétences (séparées par des virgules)</label>
          <textarea 
            name="skills" 
            value={formData.skills} 
            onChange={handleChange} 
            placeholder="Ex: React, Node.js, Design, Communication..." 
            rows="3"
            required
          ></textarea>
        </div>

        <div className="form-group">
          {/* قسم التسمية مع زر الذكاء الاصطناعي */}
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'8px'}}>
            <label style={{marginBottom:0}}>Rôle / Spécialité</label>
            <button 
              type="button" 
              onClick={handleAutoFill} 
              style={{
                background: 'rgba(236, 72, 153, 0.1)', 
                border: '1px solid #ec4899', 
                borderRadius: '8px',
                color: '#ec4899', 
                cursor: 'pointer', 
                fontSize: '0.75rem',
                padding: '5px 10px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontWeight: 'bold',
                transition: '0.3s'
              }}
              className="ai-btn"
              title="Cliquez pour détecter automatiquement votre rôle"
            >
              <Sparkles size={14} /> IA Auto-détecter
            </button>
          </div>
          
          <input 
            type="text" 
            name="role" 
            value={formData.role} 
            onChange={handleChange} 
            placeholder="Ex: Développeur Fullstack (ou utilisez l'IA)" 
          />
        </div>

        <div className="form-group">
          <label>Projet (Nuit de l'Info ou autre)</label>
          <input 
            type="text" 
            name="project" 
            value={formData.project} 
            onChange={handleChange} 
            placeholder="Nom de votre projet..." 
          />
        </div>

        <button type="submit" className="btn-primary">
          Lancer vers l'infini 🌌
        </button>
      </form>
    </div>
  );
};

export default StudentForm;