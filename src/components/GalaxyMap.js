import React, { useMemo } from 'react';
import { X } from 'lucide-react';

const GalaxyMap = ({ students, onFilter, activeFilter }) => {
  
  // 1. خوارزمية تحليل وتجميع المهارات
  const skillsGalaxy = useMemo(() => {
    const allSkills = {};
    
    students.forEach(student => {
      student.skills.forEach(skill => {
        const key = skill.trim(); 
        const lowerKey = key.toLowerCase();
        
        if(!key) return;

        // تحديد اللون بناءً على نوع المهارة
        let categoryColor = '#10b981'; // Default: Emerald (Soft Skills / Autre)
        
        const techKeywords = ['react', 'js', 'node', 'python', 'java', 'c#', 'php', 'sql', 'docker', 'git', 'aws', 'linux'];
        const designKeywords = ['figma', 'css', 'design', 'ui', 'ux', 'art', 'photoshop', 'video', '3d', 'blender'];

        if (techKeywords.some(k => lowerKey.includes(k))) categoryColor = '#6366f1'; // Indigo (Tech)
        if (designKeywords.some(k => lowerKey.includes(k))) categoryColor = '#ec4899'; // Pink (Design)

        if (allSkills[lowerKey]) {
          allSkills[lowerKey].count += 1;
        } else {
          allSkills[lowerKey] = { name: key, count: 1, color: categoryColor };
        }
      });
    });

    // ترتيب المهارات من الأكثر تكراراً إلى الأقل
    return Object.values(allSkills).sort((a,b) => b.count - a.count);
  }, [students]);

  return (
    <div className="card galaxy-section" style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* رأس البطاقة وزر إلغاء الفلتر */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', zIndex: 10, position: 'relative'}}>
        <div>
          <h2 style={{marginTop:0, marginBottom: '5px'}}>✨ Constellation des Talents</h2>
          <p style={{fontSize:'0.9rem', color:'#94a3b8', margin:0}}>
            Cliquez sur une étoile pour filtrer l'équipage.
          </p>
        </div>
        
        {activeFilter && (
          <button 
            className="reset-filter" 
            onClick={() => onFilter(null)}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              padding: '8px 12px',
              borderRadius: '20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              transition: '0.3s'
            }}
          >
            <X size={14} /> Effacer le filtre
          </button>
        )}
      </div>

      {/* خلفية خطوط الكوكبة (Decoratif) */}
      <svg className="constellation-lines" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.3, pointerEvents: 'none', zIndex: 1}}>
         <line x1="10%" y1="20%" x2="40%" y2="50%" stroke="white" strokeWidth="1" strokeDasharray="5,5" />
         <line x1="40%" y1="50%" x2="80%" y2="30%" stroke="white" strokeWidth="1" strokeDasharray="5,5" />
         <line x1="50%" y1="80%" x2="40%" y2="50%" stroke="white" strokeWidth="1" strokeDasharray="5,5" />
         <circle cx="40%" cy="50%" r="2" fill="white" />
         <circle cx="80%" cy="30%" r="2" fill="white" />
         <circle cx="10%" cy="20%" r="2" fill="white" />
      </svg>

      {/* حاوية النجوم */}
      <div className="galaxy-container" style={{zIndex: 5, position: 'relative', marginTop: '20px'}}>
        {skillsGalaxy.length === 0 && <p style={{color:'#64748b'}}>La galaxie est vide... Lancez le premier astronaute !</p>}
        
        {skillsGalaxy.map((skillObj, index) => {
          // حساب الحجم الديناميكي (بحد أقصى 130px)
          const size = Math.min(130, 50 + (skillObj.count * 12));
          const isActive = activeFilter && activeFilter.toLowerCase() === skillObj.name.toLowerCase();
          
          // إذا كان هناك فلتر نشط، اجعل النجوم غير المختارة شفافة
          const opacity = activeFilter && !isActive ? 0.2 : 1;

          return (
            <div 
              key={index} 
              className={`star-skill ${isActive ? 'active' : ''}`}
              onClick={() => onFilter(isActive ? null : skillObj.name)}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                fontSize: `${Math.max(11, size / 5.5)}px`,
                backgroundColor: skillObj.color,
                boxShadow: `0 0 ${size/2}px ${skillObj.color}`,
                animationDelay: `${index * 0.15}s`,
                opacity: opacity,
                transform: isActive ? 'scale(1.15)' : 'scale(1)',
                border: isActive ? '3px solid white' : 'none'
              }}
              title={`${skillObj.name}: Maîtrisé par ${skillObj.count} étudiants`}
            >
              {skillObj.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GalaxyMap;