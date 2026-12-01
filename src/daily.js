import { patterns } from "./data/patterns.js";

export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// 5 consecutive patterns, advancing by 5 each day, so all 16 patterns rotate.
export function dailyPicks() {
  const d = new Date();
  const dayNumber = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  const picks = [];
  for (let k = 0; k < 5; k++) {
    const n = dayNumber * 5 + k;
    const pattern = patterns[n % patterns.length];
    const i = Math.floor(n / patterns.length) % pattern.problems.length;
    picks.push({ id: `${pattern.id}-${i}`, pattern, problem: pattern.problems[i] });
  }
  return picks;
}

// done is { "problem-id": "YYYY-MM-DD" }. Streak = consecutive days ending today (or yesterday).
export function streakFrom(done) {
  const days = new Set(Object.values(done));
  const cur = new Date();
  if (!days.has(todayKey(cur))) cur.setDate(cur.getDate() - 1);
  let streak = 0;
  while (days.has(todayKey(cur))) {
    streak++;
    cur.setDate(cur.getDate() - 1);
  }
  return streak;
}
