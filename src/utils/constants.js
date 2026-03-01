export const STORAGE_KEY = 'weekly_v1';

export const DEFAULT_STATE = {
  phase: 'setup', // setup | active | complete
  tasks: [],
  currentIndex: 0,
  completedCount: 0,
  weekStart: null,
  streak: 0,
  lastCompletedWeek: null,
  completionMessage: null,
};

export const HIGH_STREAK_MESSAGES = [
  "You've become the kind of person who doesn't quit.",
  "Discipline is the highest form of self-respect.",
  "The fire in you burns hotter than most will ever feel.",
  "You don't need motivation. You have something better — a system.",
  "This is what separating yourself looks like from the inside.",
  "The person you are becoming is worth every hard day.",
  "Most people dream of this. You're living it.",
  "You've made consistency a personality trait. That's rare.",
  "The gap between you and who you were is real and it's growing.",
  "Momentum is your most valuable asset. Don't waste it.",
  "You are proof that small commitments compound into something remarkable.",
  "Every week you finish, you make it harder to quit. Good.",
  "The flame doesn't lie. Neither does your track record.",
  "Some people wait for the right time. You made this the right time.",
  "You've stopped bargaining with yourself. That's mastery.",
  "Not everyone gets here. You did.",
  "Your future self is nodding at you right now.",
  "What you're building cannot be bought, borrowed, or faked.",
  "Another week. Another version of you that didn't exist before.",
  "This is what living on purpose actually feels like.",
  "Consistency this deep isn't habit anymore — it's identity.",
  "You've shown up so many times, showing up is now who you are.",
  "The scoreboard doesn't lie. Look at what you've built.",
  "You are in the top percentile of people who finish what they start.",
  "The hardest weeks are behind you. The best ones are ahead.",
  "You didn't find discipline. You forged it.",
  "Every task you completed was a vote for the person you want to be.",
  "The difference between who you were and who you are is measurable now.",
  "This kind of follow-through is extraordinarily rare. You have it.",
  "You've earned this flame. Now keep it burning.",
];

export function getCompletionMessage(streak) {
  if (streak >= 5) {
    const index = Math.floor(Math.random() * HIGH_STREAK_MESSAGES.length);
    return HIGH_STREAK_MESSAGES[index];
  }
  if (streak >= 3) return 'The flame burns brighter. Keep going.';
  if (streak >= 2) return 'Consistency is taking root.';
  return 'Every journey begins with one week.';
}

export function getWeekStart() {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day;
  const start = new Date(now.setDate(diff));
  start.setHours(0, 0, 0, 0);
  return start.getTime();
}

export function getFlameIntensity(streak) {
  if (streak === 0) return 0;
  if (streak < 2) return 0.3;
  if (streak < 4) return 0.6;
  if (streak < 7) return 0.8;
  return 1.0;
}
