// LocalStorage utilities for quiz progress persistence

export interface UserProgress {
  level: number;
  xp: number;
  currentStreak: number;
  longestStreak: number;
  lastPlayedDate: string;
  totalQuizzes: number;
  totalCorrect: number;
  totalQuestions: number;
  badges: string[];
  quizHistory: QuizResult[];
}

export interface QuizResult {
  date: string;
  phase: number;
  score: number;
  totalQuestions: number;
  xpEarned: number;
  timeSpent: number;
}

export interface QuizState {
  currentQuestion: number;
  answers: (number | null)[];
  timeLeft: number;
  quizStartTime: number;
  phase: number;
}

const STORAGE_KEY = 'askAyoUserProgress';
const QUIZ_STATE_KEY = 'askAyoQuizState';

// Get user progress from localStorage
export function getUserProgress(): UserProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getDefaultProgress();
    
    const progress = JSON.parse(stored);
    
    // Update streak based on last played date
    const today = new Date().toISOString().split('T')[0];
    const lastPlayed = progress.lastPlayedDate;
    
    if (lastPlayed !== today) {
      const daysDiff = getDaysDifference(lastPlayed, today);
      if (daysDiff > 1) {
        // Streak broken
        progress.currentStreak = 0;
      }
    }
    
    return progress;
  } catch (error) {
    console.error('Error loading quiz progress:', error);
    return getDefaultProgress();
  }
}

// Save user progress to localStorage
export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving quiz progress:', error);
  }
}

// Get quiz state from localStorage
export function getQuizState(phase: number): QuizState | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem(QUIZ_STATE_KEY);
    if (!stored) return null;
    
    const state = JSON.parse(stored);
    
    // Only return state if it's for the same phase
    if (state.phase === phase) {
      return state;
    }
    
    return null;
  } catch (error) {
    console.error('Error loading quiz state:', error);
    return null;
  }
}

// Save quiz state to localStorage
export function saveQuizState(state: QuizState): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving quiz state:', error);
  }
}

// Clear quiz state (when quiz is completed or abandoned)
export function clearQuizState(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(QUIZ_STATE_KEY);
  } catch (error) {
    console.error('Error clearing quiz state:', error);
  }
}

// Update progress after completing a quiz
export function updateProgressAfterQuiz(
  currentProgress: UserProgress,
  result: QuizResult
): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  const lastPlayed = currentProgress.lastPlayedDate;
  
  // Update streak
  let newStreak = currentProgress.currentStreak;
  if (lastPlayed !== today) {
    const daysDiff = getDaysDifference(lastPlayed, today);
    if (daysDiff === 1) {
      // Consecutive day
      newStreak += 1;
    } else if (daysDiff > 1) {
      // Streak broken, start new
      newStreak = 1;
    }
  }
  
  // Calculate new XP and level
  const newXP = currentProgress.xp + result.xpEarned;
  const newLevel = calculateLevel(newXP);
  
  // Check for new badges
  const newBadges = [...currentProgress.badges];
  if (result.phase === 0 && result.score >= 7 && !newBadges.includes('Ayo Explorer')) {
    newBadges.push('Ayo Explorer');
  }
  
  const updatedProgress: UserProgress = {
    ...currentProgress,
    level: newLevel,
    xp: newXP,
    currentStreak: newStreak,
    longestStreak: Math.max(newStreak, currentProgress.longestStreak),
    lastPlayedDate: today,
    totalQuizzes: currentProgress.totalQuizzes + 1,
    totalCorrect: currentProgress.totalCorrect + result.score,
    totalQuestions: currentProgress.totalQuestions + result.totalQuestions,
    badges: newBadges,
    quizHistory: [result, ...currentProgress.quizHistory].slice(0, 50) // Keep last 50
  };
  
  saveUserProgress(updatedProgress);
  clearQuizState(); // Clear in-progress state when quiz is completed
  return updatedProgress;
}

// Helper functions
function getDefaultProgress(): UserProgress {
  return {
    level: 1,
    xp: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastPlayedDate: '',
    totalQuizzes: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    badges: [],
    quizHistory: []
  };
}

function calculateLevel(xp: number): number {
  // Level up every 500 XP
  return Math.floor(xp / 500) + 1;
}

function getDaysDifference(date1: string, date2: string): number {
  if (!date1) return 999; // No previous date
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

// Calculate XP needed for next level
export function getXPForNextLevel(currentXP: number): number {
  const currentLevel = calculateLevel(currentXP);
  return currentLevel * 500;
}

// Calculate XP progress percentage
export function getXPProgress(currentXP: number): number {
  const xpInCurrentLevel = currentXP % 500;
  return (xpInCurrentLevel / 500) * 100;
}

