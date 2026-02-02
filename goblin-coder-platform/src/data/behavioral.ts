import { BehaviorQuestion } from '@/types';

// Behavioral interview questions with STAR framework guidance

export const BEHAVIOR_QUESTIONS: BehaviorQuestion[] = [
  {
    id: 'b1',
    category: 'LEADERSHIP',
    question: 'Tell me about a time you demonstrated leadership on a project.',
    tips: [
      'Focus on your specific role and contributions',
      'Explain the context and why leadership was needed',
      'Highlight the impact of your leadership',
      'Be specific about actions you took'
    ],
    framework: 'STAR',
    examples: [
      'Situation: Team was falling behind on sprint deadlines',
      'Task: Needed to get project back on track and improve team morale',
      'Action: Organized daily standups, redistributed workload, mentored junior developers',
      'Result: Delivered project on time, improved team velocity by 30%'
    ]
  },
  {
    id: 'b2',
    category: 'CONFLICT',
    question: 'Describe a situation where you had a conflict with a team member. How did you resolve it?',
    tips: [
      'Show emotional maturity and professionalism',
      'Focus on the resolution, not the conflict itself',
      'Demonstrate empathy and communication skills',
      'Highlight what you learned from the experience'
    ],
    framework: 'STAR',
    examples: [
      'Situation: Disagreement with colleague about architectural approach',
      'Task: Needed to make a decision while maintaining team harmony',
      'Action: Scheduled 1-on-1 meeting, listened to concerns, created proof of concept for both approaches',
      'Result: Made data-driven decision, strengthened working relationship'
    ]
  },
  {
    id: 'b3',
    category: 'GROWTH',
    question: 'Tell me about a time you failed and what you learned from it.',
    tips: [
      'Choose a real failure that had meaningful lessons',
      'Show accountability - own your mistakes',
      'Focus on the learning and growth',
      'Demonstrate how you applied those lessons later'
    ],
    framework: 'STAR',
    examples: [
      'Situation: Deployed code that caused production outage',
      'Task: Needed to fix the issue and prevent future occurrences',
      'Action: Rolled back quickly, conducted root cause analysis, implemented better testing',
      'Result: Created deployment checklist, introduced staging environment, no similar issues since'
    ]
  }
];

export function getBehaviorQuestionById(id: string): BehaviorQuestion | undefined {
  return BEHAVIOR_QUESTIONS.find(q => q.id === id);
}

export function getBehaviorQuestionsByCategory(
  category: 'LEADERSHIP' | 'TEAMWORK' | 'CONFLICT' | 'GROWTH'
): BehaviorQuestion[] {
  return BEHAVIOR_QUESTIONS.filter(q => q.category === category);
}

export function getRandomBehaviorQuestion(): BehaviorQuestion {
  return BEHAVIOR_QUESTIONS[Math.floor(Math.random() * BEHAVIOR_QUESTIONS.length)];
}
