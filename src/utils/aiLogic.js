// src/utils/aiLogic.js

// 1. مولد الأفاتار (محدث للإصدار v9 الأسرع)
export const getAvatarUrl = (seed) => {
  // نستخدم encodeURIComponent لضمان أن الأسماء التي تحتوي على مسافات تعمل بشكل صحيح
  const safeSeed = encodeURIComponent(seed);
  return `https://api.dicebear.com/9.x/avataaars/svg?seed=${safeSeed}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
};

// 2. الذكاء الاصطناعي لتصنيف الدور (Role AI)
export const detectRoleAI = (skillsString) => {
  if (!skillsString) return "Astronaute 🧑‍🚀";
  
  const s = skillsString.toLowerCase();
  
  if (s.includes('react') || s.includes('vue') || s.includes('angular') || s.includes('css') || s.includes('html') || s.includes('tailwind')) {
    return "Développeur Frontend 🎨";
  }
  if (s.includes('node') || s.includes('express') || s.includes('php') || s.includes('laravel') || s.includes('sql') || s.includes('mongo')) {
    return "Développeur Backend ⚙️";
  }
  if (s.includes('python') || s.includes('panda') || s.includes('tensorflow') || s.includes('pytorch') || s.includes('data')) {
    return "Data Scientist 🧠";
  }
  if (s.includes('figma') || s.includes('adobe') || s.includes('xd') || s.includes('ui') || s.includes('ux')) {
    return "Designer UI/UX ✨";
  }
  if (s.includes('docker') || s.includes('kubernetes') || s.includes('aws') || s.includes('linux') || s.includes('bash')) {
    return "DevOps / SysAdmin 🏗️";
  }
  if (s.includes('c#') || s.includes('unity') || s.includes('unreal') || s.includes('blender')) {
    return "Développeur Jeux 🎮";
  }
  if (s.includes('java') || s.includes('kotlin') || s.includes('swift') || s.includes('flutter')) {
    return "Développeur Mobile 📱";
  }

  return "Explorateur Polyvalent 🚀"; // الافتراضي
};

// 3. نظام التوافق (Matching System)
export const findMatches = (targetStudent, allStudents) => {
  if (!targetStudent) return [];

  return allStudents
    .filter(s => s.id !== targetStudent.id)
    .map(other => {
      // إيجاد المهارات المشتركة (بدون حساسية لحالة الأحرف)
      const targetSkills = targetStudent.skills.map(sk => sk.toLowerCase().trim());
      const otherSkills = other.skills.map(sk => sk.toLowerCase().trim());
      
      const common = targetStudent.skills.filter((skill, index) => 
        otherSkills.includes(targetSkills[index])
      );
      
      // حساب نسبة التوافق
      const totalUnique = new Set([...targetSkills, ...otherSkills]).size;
      const percent = totalUnique === 0 ? 0 : Math.round((common.length / totalUnique) * 100);

      return { ...other, matchPercent: percent, commonSkills: common };
    })
    .sort((a, b) => b.matchPercent - a.matchPercent) // الأقوى توافقاً أولاً
    .slice(0, 3); // إرجاع أفضل 3 فقط
};

// 4. نظام الإنجازات (Achievements)
export const checkAchievements = (student) => {
  let achievements = [];
  
  // شروط الحصول على الأوسمة
  if (student.skills.length >= 5) achievements.push("🎖️ Maître des Compétences");
  if (student.project && student.project !== 'Confidentiel') achievements.push("💡 Innovateur");
  if (student.skills.some(s => ['python', 'ai', 'ml', 'gpt'].includes(s.toLowerCase()))) achievements.push("🤖 Futuriste");
  if (student.skills.some(s => ['react', 'vue', 'angular'].includes(s.toLowerCase()))) achievements.push("🎨 Artiste du Code");
  
  // وسام افتراضي
  if (achievements.length === 0) achievements.push("🌱 Débutant Prometteur");
  
  return achievements;
};