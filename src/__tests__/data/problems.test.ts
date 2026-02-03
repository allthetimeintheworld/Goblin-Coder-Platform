import { INITIAL_PROBLEMS } from '@/data/problems';

describe('Problems Data', () => {
  it('contains the expected number of problems', () => {
    expect(INITIAL_PROBLEMS.length).toBe(120);
  });

  it('contains problems from multiple categories', () => {
    const categories = new Set(INITIAL_PROBLEMS.map(p => p.category));
    expect(categories.size).toBeGreaterThanOrEqual(5);
  });

  it('each problem has required fields', () => {
    INITIAL_PROBLEMS.forEach((problem) => {
      expect(problem).toHaveProperty('id');
      expect(problem).toHaveProperty('title');
      expect(problem).toHaveProperty('slug');
      expect(problem).toHaveProperty('difficulty');
      expect(problem).toHaveProperty('category');
      expect(problem).toHaveProperty('description');
      expect(problem).toHaveProperty('examples');
      expect(problem).toHaveProperty('constraints');
      expect(problem).toHaveProperty('hints');
      expect(problem).toHaveProperty('testCases');
    });
  });

  it('each problem has valid difficulty level', () => {
    const validDifficulties = ['EASY', 'MEDIUM', 'HARD'];
    
    INITIAL_PROBLEMS.forEach((problem) => {
      expect(validDifficulties).toContain(problem.difficulty);
    });
  });

  it('each problem has at least one example', () => {
    INITIAL_PROBLEMS.forEach((problem) => {
      expect(problem.examples.length).toBeGreaterThan(0);
    });
  });

  it('each problem has at least one test case', () => {
    INITIAL_PROBLEMS.forEach((problem) => {
      expect(problem.testCases.length).toBeGreaterThan(0);
    });
  });

  it('each example has input and output', () => {
    INITIAL_PROBLEMS.forEach((problem) => {
      problem.examples.forEach((example) => {
        expect(example).toHaveProperty('input');
        expect(example).toHaveProperty('output');
      });
    });
  });

  it('each test case has required fields', () => {
    INITIAL_PROBLEMS.forEach((problem) => {
      problem.testCases.forEach((testCase) => {
        expect(testCase).toHaveProperty('id');
        expect(testCase).toHaveProperty('input');
        expect(testCase).toHaveProperty('expectedOutput');
        expect(testCase).toHaveProperty('isHidden');
      });
    });
  });

  it('slugs are unique', () => {
    const slugs = INITIAL_PROBLEMS.map((p) => p.slug);
    const uniqueSlugs = new Set(slugs);
    expect(slugs.length).toBe(uniqueSlugs.size);
  });

  it('ids are unique', () => {
    const ids = INITIAL_PROBLEMS.map((p) => p.id);
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });
});
