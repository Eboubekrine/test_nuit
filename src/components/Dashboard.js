// src/components/Dashboard.js
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = ({ students }) => {
  // 1. تحليل المهارات الأكثر تكراراً
  const skillCounts = {};
  students.forEach(s => s.skills.forEach(skill => {
    const k = skill.toUpperCase();
    skillCounts[k] = (skillCounts[k] || 0) + 1;
  }));
  
  const skillData = Object.keys(skillCounts)
    .map(key => ({ name: key, count: skillCounts[key] }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5); // أفضل 5 مهارات

  // 2. توزيع الأدوار (Roles)
  const roleCounts = {};
  students.forEach(s => {
    const role = s.role.split(' ')[0] || "Autre"; // أخذ الكلمة الأولى فقط للتجميع
    roleCounts[role] = (roleCounts[role] || 0) + 1;
  });

  const roleData = Object.keys(roleCounts).map(key => ({ name: key, value: roleCounts[key] }));
  const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="dashboard-analytics fade-in">
      <div className="card chart-card">
        <h3>📊 Top 5 Compétences</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <BarChart data={skillData}>
              <XAxis dataKey="name" stroke="#cbd5e1" fontSize={12} tickLine={false} />
              <YAxis stroke="#cbd5e1" hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="count" fill="#6366f1" radius={[10, 10, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card chart-card">
        <h3>🎯 Répartition des Rôles</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={roleData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {roleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="card stats-card">
        <h3>📈 Stats Globales</h3>
        <div className="stat-row">
          <div>
            <span className="stat-val">{students.length}</span>
            <span className="stat-label">Astronautes</span>
          </div>
          <div>
            <span className="stat-val">{Object.keys(skillCounts).length}</span>
            <span className="stat-label">Compétences Uniques</span>
          </div>
          <div>
            <span className="stat-val">{students.reduce((acc, s) => acc + (s.project !== 'Confidentiel' ? 1 : 0), 0)}</span>
            <span className="stat-label">Projets Actifs</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;