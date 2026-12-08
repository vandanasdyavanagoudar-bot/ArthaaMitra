import { BilingualText, LearningCategory, UserProgress } from '../types';

export interface AchievementBadge {
  id: string;
  iconName: 'book' | 'award' | 'piggy' | 'wallet' | 'shield' | 'trophy';
  title: BilingualText;
  description: BilingualText;
  progressLabel: (ctx: AchievementContext) => BilingualText;
  isUnlocked: (ctx: AchievementContext) => boolean;
}

export interface AchievementContext {
  completedCount: number;
  totalLessons: number;
  quizAttemptsCount: number;
  highestQuizPct: number;
  categoryCompletion: Record<string, { done: number; total: number }>;
}

export function buildAchievementContext(
  progress: UserProgress,
  categories: LearningCategory[],
  totalLessons: number
): AchievementContext {
  const validTopicIds = new Set(
    categories.flatMap((cat) => cat.topics.map((t) => t.id))
  );
  const uniqueCompletedIds = new Set(
    progress.completedTopicIds.filter((id) => validTopicIds.has(id))
  );
  const completedCount = uniqueCompletedIds.size;

  const highestQuizPct = progress.quizAttempts.reduce((max, attempt) => {
    if (attempt.total <= 0) return max;
    const pct = Math.round((attempt.score / attempt.total) * 100);
    return pct > max ? pct : max;
  }, 0);

  const categoryCompletion: Record<string, { done: number; total: number }> = {};
  for (const cat of categories) {
    const done = cat.topics.filter((t) => uniqueCompletedIds.has(t.id)).length;
    categoryCompletion[cat.id] = { done, total: cat.topics.length };
  }

  return {
    completedCount,
    totalLessons,
    quizAttemptsCount: progress.quizAttempts.length,
    highestQuizPct,
    categoryCompletion,
  };
}

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  {
    id: 'first-lesson',
    iconName: 'book',
    title: {
      en: 'First Lesson Completed',
      kn: 'ಪ್ರಥಮ ಪಾಠ ಪೂರ್ಣ',
      hi: 'पहला पाठ पूरा',
    },
    description: {
      en: 'Complete at least 1 financial lesson to begin your learning journey.',
      kn: 'ನಿಮ್ಮ ಕಲಿಕಾ ಪಯಣವನ್ನು ಆರಂಭಿಸಲು ಕನಿಷ್ಠ 1 ಆರ್ಥಿಕ ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      hi: 'अपनी सीखने की यात्रा शुरू करने के लिए कम से कम 1 वित्तीय पाठ पूरा करें।',
    },
    progressLabel: (ctx) => ({
      en: `${Math.min(ctx.completedCount, 1)} / 1 lesson`,
      kn: `${Math.min(ctx.completedCount, 1)} / 1 ಪಾಠ`,
      hi: `${Math.min(ctx.completedCount, 1)} / 1 पाठ`,
    }),
    isUnlocked: (ctx) => ctx.completedCount >= 1,
  },
  {
    id: 'quiz-beginner',
    iconName: 'award',
    title: {
      en: 'Quiz Beginner',
      kn: 'ರಸಪ್ರಶ್ನೆ ಆರಂಭಿಕ',
      hi: 'क्विज़ शुरुआती',
    },
    description: {
      en: 'Finish your first category quiz or full literacy quiz.',
      kn: 'ನಿಮ್ಮ ಮೊದಲ ವಿಭಾಗದ ರಸಪ್ರಶ್ನೆ ಅಥವಾ ಪೂರ್ಣ ರಸಪ್ರಶ್ನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      hi: 'अपना पहला श्रेणी क्विज़ या पूरा साक्षरता क्विज़ समाप्त करें।',
    },
    progressLabel: (ctx) => ({
      en: `${Math.min(ctx.quizAttemptsCount, 1)} / 1 quiz`,
      kn: `${Math.min(ctx.quizAttemptsCount, 1)} / 1 ರಸಪ್ರಶ್ನೆ`,
      hi: `${Math.min(ctx.quizAttemptsCount, 1)} / 1 क्विज़`,
    }),
    isUnlocked: (ctx) => ctx.quizAttemptsCount >= 1,
  },
  {
    id: 'savings-star',
    iconName: 'piggy',
    title: {
      en: 'Savings Star',
      kn: 'ಉಳಿತಾಯ ತಾರೆ',
      hi: 'बचत सितारा',
    },
    description: {
      en: 'Complete all 5 lessons in Savings and Banking.',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ವಿಭಾಗದ ಎಲ್ಲಾ 5 ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      hi: 'बचत और बैंकिंग श्रेणी के सभी 5 पाठ पूरे करें।',
    },
    progressLabel: (ctx) => {
      const cat = ctx.categoryCompletion['savings-banking'] || {
        done: 0,
        total: 5,
      };
      return {
        en: `${cat.done} / ${cat.total} lessons`,
        kn: `${cat.done} / ${cat.total} ಪಾಠಗಳು`,
        hi: `${cat.done} / ${cat.total} पाठ`,
      };
    },
    isUnlocked: (ctx) => {
      const cat = ctx.categoryCompletion['savings-banking'];
      return Boolean(cat && cat.done >= cat.total);
    },
  },
  {
    id: 'budget-smart',
    iconName: 'wallet',
    title: {
      en: 'Budget Planner',
      kn: 'ಬಜೆಟ್ ಜಾಣ',
      hi: 'बजट स्मार्ट',
    },
    description: {
      en: 'Complete all 4 lessons in Budget Management.',
      kn: 'ಬಜೆಟ್ ನಿರ್ವಹಣೆ ವಿಭಾಗದ ಎಲ್ಲಾ 4 ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      hi: 'बजट प्रबंधन श्रेणी के सभी 4 पाठ पूरे करें।',
    },
    progressLabel: (ctx) => {
      const cat = ctx.categoryCompletion['budget-management'] || {
        done: 0,
        total: 4,
      };
      return {
        en: `${cat.done} / ${cat.total} lessons`,
        kn: `${cat.done} / ${cat.total} ಪಾಠಗಳು`,
        hi: `${cat.done} / ${cat.total} पाठ`,
      };
    },
    isUnlocked: (ctx) => {
      const cat = ctx.categoryCompletion['budget-management'];
      return Boolean(cat && cat.done >= cat.total);
    },
  },
  {
    id: 'safety-guardian',
    iconName: 'shield',
    title: {
      en: 'Digital Safety Guardian',
      kn: 'ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ರಕ್ಷಕ',
      hi: 'डिजिटल सुरक्षा रक्षक',
    },
    description: {
      en: 'Complete all 5 lessons in Digital Payment Safety.',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ ವಿಭಾಗದ ಎಲ್ಲಾ 5 ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      hi: 'डिजिटल भुगतान सुरक्षा श्रेणी के सभी 5 पाठ पूरे करें।',
    },
    progressLabel: (ctx) => {
      const cat = ctx.categoryCompletion['digital-payment-safety'] || {
        done: 0,
        total: 5,
      };
      return {
        en: `${cat.done} / ${cat.total} lessons`,
        kn: `${cat.done} / ${cat.total} ಪಾಠಗಳು`,
        hi: `${cat.done} / ${cat.total} पाठ`,
      };
    },
    isUnlocked: (ctx) => {
      const cat = ctx.categoryCompletion['digital-payment-safety'];
      return Boolean(cat && cat.done >= cat.total);
    },
  },
  {
    id: 'financial-champion',
    iconName: 'trophy',
    title: {
      en: 'Financial Literacy Champion',
      kn: 'ಆರ್ಥಿಕ ಸಾಕ್ಷರತಾ ಚಾಂಪಿಯನ್',
      hi: 'वित्तीय साक्षरता चैंपियन',
    },
    description: {
      en: 'Complete all 19 lessons (100%) and score 75% or above in a quiz.',
      kn: 'ಎಲ್ಲಾ 19 ಪಾಠಗಳನ್ನು (100%) ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ 75%+ ಅಂಕ ಗಳಿಸಿ.',
      hi: 'सभी 19 पाठ (100%) पूरे करें और किसी क्विज़ में 75% या अधिक अंक प्राप्त करें।',
    },
    progressLabel: (ctx) => ({
      en: `${ctx.completedCount}/${ctx.totalLessons} · Best ${ctx.highestQuizPct}%`,
      kn: `${ctx.completedCount}/${ctx.totalLessons} · ಗರಿಷ್ಠ ${ctx.highestQuizPct}%`,
      hi: `${ctx.completedCount}/${ctx.totalLessons} · सर्वश्रेष्ठ ${ctx.highestQuizPct}%`,
    }),
    isUnlocked: (ctx) =>
      ctx.completedCount >= ctx.totalLessons && ctx.highestQuizPct >= 75,
  },
];
