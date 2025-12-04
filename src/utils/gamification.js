// src/utils/gamification.js

export const calculateXP = (student) => {
  let xp = 0;
  // 10 XP لكل مهارة
  xp += student.skills.length * 10;
  // 50 XP إذا كان لديه مشروع
  if (student.project && student.project !== 'Confidentiel') xp += 50;
  // 5 XP لكل حرف في الوصف (محاكاة لنشاطه)
  xp += student.role.length * 2;
  return xp;
};

export const getLevel = (xp) => {
  return Math.floor(xp / 50) + 1; // كل 50 نقطة مستوى جديد
};

export const getRankBadge = (index) => {
  if (index === 0) return "🥇 Grand Maître";
  if (index === 1) return "🥈 Expert";
  if (index === 2) return "🥉 Confirmé";
  return "🚀 Explorateur";
};