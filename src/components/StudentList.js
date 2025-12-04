import React from 'react';

const StudentList = ({ students, filter }) => {
  // Filtrer les étudiants si un filtre est actif
  const filteredStudents = filter 
    ? students.filter(s => s.skills.some(skill => skill.toLowerCase() === filter.toLowerCase()))
    : students;

  return (
    <section className="student-list">
      <h2 className="section-title">
        👨‍🚀 Équipage {filter ? `(Expert en ${filter})` : `(${students.length} membres)`}
      </h2>
      
      {filteredStudents.length === 0 && (
        <p style={{textAlign:'center', color:'#94a3b8'}}>Aucun astronaute trouvé avec ce critère.</p>
      )}

      <div className="student-grid">
        {filteredStudents.map(student => (
          <div key={student.id} className="student-card">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom:'10px'}}>
              <h3 style={{margin:0}}>{student.name}</h3>
              <span style={{fontSize: '1.8rem'}}>{student.avatar}</span>
            </div>
            
            <div style={{color: '#ec4899', fontWeight: 'bold', fontSize:'0.9rem', marginBottom:'10px'}}>
              {student.role}
            </div>
            
            <div style={{marginBottom: '15px'}}>
              <span style={{
                  background: 'linear-gradient(45deg, #6366f1, #8b5cf6)', 
                  padding: '5px 10px', 
                  borderRadius: '8px', 
                  fontSize: '0.8rem', 
                  fontWeight:'bold',
                  color: 'white'
                }}>
                {student.badge}
              </span>
            </div>

            <div style={{marginBottom:'10px'}}>
              {student.skills.map((skill, idx) => (
                <span key={idx} className="pill">{skill}</span>
              ))}
            </div>

            {student.project !== 'Confidentiel' && (
              <p style={{fontSize: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px', marginTop:'10px', color:'#cbd5e1'}}>
                🚧 <strong>Projet:</strong> {student.project}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default StudentList;