'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { INITIAL_PROBLEMS } from '@/data/problems';
import { ThemeToggle } from '@/components/theme-toggle';
import { useProgress } from '@/hooks/useProgress';

interface TestResult {
  id: string;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  error?: string;
}

export default function ProblemDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const problem = INITIAL_PROBLEMS.find(p => p.slug === slug);
  const [activeTab, setActiveTab] = useState<'description' | 'submission'>('description');
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [code, setCode] = useState(`// Write your solution here
// Define a function named 'solution' that takes the input and returns the result

function solution(input) {
  // Your code here
  
  return result;
}

// Example for "Is Unique" problem:
// function solution(str) {
//   const seen = new Set();
//   for (const char of str) {
//     if (seen.has(char)) return false;
//     seen.add(char);
//   }
//   return true;
// }
`);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [consoleOutput, setConsoleOutput] = useState<string>('');
  
  const { getStatus, markAsSolved, markAsAttempted, resetProgress, isLoaded, progress } = useProgress();
  const status = getStatus(slug);
  const problemProgress = progress[slug];

  if (!problem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center game-card p-12">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold mb-4">Problem Not Found</h2>
          <Link href="/problems" className="btn-primary">← Back to Problems</Link>
        </div>
      </div>
    );
  }

  const revealNextHint = () => {
    if (hintsRevealed < problem.hints.length) {
      setHintsRevealed(hintsRevealed + 1);
    }
  };

  const runCode = async () => {
    if (selectedLanguage !== 'javascript') {
      setConsoleOutput(`⚠️ Only JavaScript execution is supported in the browser.\nFor ${selectedLanguage}, please use a local IDE.`);
      setTestResults([]);
      return;
    }

    setIsRunning(true);
    setConsoleOutput('Running tests...\n');
    const results: TestResult[] = [];
    const logs: string[] = [];

    // Create a custom console for capturing output
    const customConsole = {
      log: (...args: unknown[]) => logs.push(args.map(a => String(a)).join(' ')),
      error: (...args: unknown[]) => logs.push('ERROR: ' + args.map(a => String(a)).join(' ')),
      warn: (...args: unknown[]) => logs.push('WARN: ' + args.map(a => String(a)).join(' ')),
    };

    // Only run visible test cases for now
    const visibleTests = problem.testCases.filter(tc => !tc.isHidden);
    
    for (const testCase of visibleTests) {
      try {
        // Create a sandboxed function that includes the user's code
        // eslint-disable-next-line @typescript-eslint/no-implied-eval
        const wrappedCode = `
          "use strict";
          const console = customConsole;
          ${code}
          // Try to find and call the solution function
          if (typeof solution === 'function') {
            return solution(${testCase.input});
          } else if (typeof isUnique === 'function') {
            return isUnique(${testCase.input});
          } else if (typeof checkPermutation === 'function') {
            return checkPermutation(${testCase.input});
          } else if (typeof urlify === 'function') {
            return urlify(${testCase.input});
          } else {
            throw new Error('No solution function found. Define a function named "solution" or matching the problem name.');
          }
        `;
        
        // eslint-disable-next-line @typescript-eslint/no-implied-eval
        const func = new Function('customConsole', wrappedCode);
        const actualOutput = func(customConsole);
        
        // Normalize output for comparison
        const normalizedActual = JSON.stringify(actualOutput);
        const normalizedExpected = testCase.expectedOutput;
        
        // Compare - handle both string and value comparisons
        const passed = normalizedActual === normalizedExpected || 
                       String(actualOutput) === normalizedExpected ||
                       String(actualOutput).toLowerCase() === normalizedExpected.toLowerCase();
        
        results.push({
          id: testCase.id,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: String(actualOutput),
          passed,
        });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        results.push({
          id: testCase.id,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: '',
          passed: false,
          error: errorMessage,
        });
      }
    }

    // Add summary
    const passedCount = results.filter(r => r.passed).length;
    const totalCount = results.length;
    const hiddenCount = problem.testCases.filter(tc => tc.isHidden).length;
    
    let summary = `\n✨ Results: ${passedCount}/${totalCount} visible tests passed`;
    if (hiddenCount > 0) {
      summary += `\n📦 ${hiddenCount} hidden test cases will be checked on submission`;
    }
    if (passedCount === totalCount && totalCount > 0) {
      summary = `\n🎉 All visible tests passed! Great job!`;
      if (hiddenCount > 0) {
        summary += `\n📦 ${hiddenCount} hidden test cases remain`;
      }
    }
    
    setConsoleOutput(logs.join('\n') + summary);
    setTestResults(results);
    setIsRunning(false);
    
    // Mark as attempted
    if (results.length > 0) {
      markAsAttempted(slug);
    }
  };

  // Find adjacent problems for navigation
  const currentIndex = INITIAL_PROBLEMS.findIndex(p => p.slug === slug);
  const prevProblem = currentIndex > 0 ? INITIAL_PROBLEMS[currentIndex - 1] : null;
  const nextProblem = currentIndex < INITIAL_PROBLEMS.length - 1 ? INITIAL_PROBLEMS[currentIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <Link href="/problems" className="flex items-center space-x-2 hover:text-primary transition-colors">
              <span className="text-xl">←</span>
              <span className="font-bold">Back to Problems</span>
            </Link>
            <div className="flex items-center gap-4">
              {/* Problem Navigation */}
              <div className="hidden sm:flex items-center gap-2">
                {prevProblem && (
                  <Link 
                    href={`/problems/${prevProblem.slug}`}
                    className="px-3 py-1 text-sm bg-muted hover:bg-muted/80 rounded-lg transition-colors"
                    title={prevProblem.title}
                  >
                    ← Prev
                  </Link>
                )}
                <span className="text-sm text-foreground/50">
                  {currentIndex + 1} / {INITIAL_PROBLEMS.length}
                </span>
                {nextProblem && (
                  <Link 
                    href={`/problems/${nextProblem.slug}`}
                    className="px-3 py-1 text-sm bg-muted hover:bg-muted/80 rounded-lg transition-colors"
                    title={nextProblem.title}
                  >
                    Next →
                  </Link>
                )}
              </div>
              <Link href="/" className="nav-link hidden sm:block">Home</Link>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className="w-full lg:w-1/2 border-b lg:border-b-0 lg:border-r border-border overflow-y-auto">
          <div className="p-6 sm:p-8">
            {/* Problem Status & Mark Buttons */}
            {isLoaded && (
              <div className="mb-6 p-4 rounded-xl bg-muted/30 border border-border/50">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-foreground/70">Status:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      status === 'solved' 
                        ? 'bg-green-500/20 text-green-500' 
                        : status === 'attempted'
                        ? 'bg-yellow-500/20 text-yellow-500'
                        : 'bg-gray-500/20 text-foreground/50'
                    }`}>
                      {status === 'solved' ? '✅ Solved' : status === 'attempted' ? '🔄 Attempted' : '📝 Not Started'}
                    </span>
                    {problemProgress?.attempts && (
                      <span className="text-xs text-foreground/50">
                        ({problemProgress.attempts} attempt{problemProgress.attempts > 1 ? 's' : ''})
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {status !== 'solved' && (
                      <button 
                        onClick={() => markAsSolved(slug)}
                        className="px-4 py-2 text-sm font-semibold bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                      >
                        ✓ Mark Solved
                      </button>
                    )}
                    {status !== 'attempted' && status !== 'solved' && (
                      <button 
                        onClick={() => markAsAttempted(slug)}
                        className="px-4 py-2 text-sm font-semibold bg-yellow-500 hover:bg-yellow-600 text-black rounded-lg transition-colors"
                      >
                        🔄 Mark Attempted
                      </button>
                    )}
                    {status !== 'unsolved' && (
                      <button 
                        onClick={() => resetProgress(slug)}
                        className="px-4 py-2 text-sm font-semibold bg-muted hover:bg-muted/80 text-foreground/70 rounded-lg transition-colors"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
                
                {problemProgress?.solvedAt && (
                  <div className="mt-2 text-xs text-foreground/50">
                    Solved on {new Date(problemProgress.solvedAt).toLocaleDateString()}
                  </div>
                )}
              </div>
            )}

            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h1 className="text-2xl sm:text-3xl font-bold">{problem.title}</h1>
                <span className={problem.difficulty === 'EASY' ? 'badge-easy' : problem.difficulty === 'MEDIUM' ? 'badge-medium' : 'badge-hard'}>
                  {problem.difficulty}
                </span>
              </div>
              <p className="text-foreground/70">
                <span className="font-semibold">Category:</span> {problem.category}
              </p>
            </div>

            <div className="border-b border-border mb-6">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`pb-3 px-4 font-bold transition-colors relative ${activeTab === 'description' ? 'text-primary' : 'text-foreground/60 hover:text-foreground'}`}
                >
                  Description
                  {activeTab === 'description' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>}
                </button>
                <button
                  onClick={() => setActiveTab('submission')}
                  className={`pb-3 px-4 font-bold transition-colors relative ${activeTab === 'submission' ? 'text-primary' : 'text-foreground/60 hover:text-foreground'}`}
                >
                  Submissions
                  {activeTab === 'submission' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>}
                </button>
              </div>
            </div>

            {activeTab === 'description' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-3 text-primary">Problem Description</h3>
                  <div className="space-y-3 text-foreground/90 leading-relaxed">
                    {problem.description.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 text-primary">Examples</h3>
                  {problem.examples.map((example, idx) => (
                    <div key={idx} className="mb-4 game-card">
                      <div className="mb-3">
                        <span className="font-bold text-secondary">Input:</span>
                        <code className="ml-2 px-3 py-1.5 bg-muted rounded-lg font-mono text-sm">{example.input}</code>
                      </div>
                      <div className="mb-3">
                        <span className="font-bold text-secondary">Output:</span>
                        <code className="ml-2 px-3 py-1.5 bg-muted rounded-lg font-mono text-sm">{example.output}</code>
                      </div>
                      {example.explanation && (
                        <div className="text-sm text-foreground/70 mt-2">
                          <span className="font-bold">Explanation:</span> {example.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3 text-primary">Constraints</h3>
                  <ul className="list-none space-y-2">
                    {problem.constraints.map((constraint, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-accent font-bold">•</span>
                        <span className="text-foreground/90">{constraint}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4 text-primary">Hints</h3>
                  <div className="space-y-3">
                    {problem.hints.slice(0, hintsRevealed).map((hint, idx) => (
                      <div key={idx} className="game-card bg-primary/10 border-primary/30">
                        <span className="font-bold text-sm text-primary">Hint {hint.order}:</span>
                        <p className="mt-2 text-foreground/90">{hint.content}</p>
                      </div>
                    ))}
                    {hintsRevealed < problem.hints.length && (
                      <button onClick={revealNextHint} className="btn-secondary">
                        💡 Reveal Hint ({hintsRevealed}/{problem.hints.length})
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'submission' && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📜</div>
                <p className="text-xl text-foreground/70 mb-2">No submissions yet</p>
                <p className="text-foreground/50">Run your code to see submission history here</p>
              </div>
            )}
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col bg-muted/10">
          <div className="border-b border-border p-4 bg-card">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <select 
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-4 py-2.5 bg-background border-2 border-border rounded-xl focus:outline-none focus:border-primary font-semibold transition-all"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
              <button 
                onClick={runCode}
                className={`btn-primary ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={isRunning}
              >
                ▶ Run Code
              </button>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-hidden">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-full px-4 py-3 font-mono text-sm bg-background border-2 border-border rounded-xl resize-none focus:outline-none focus:border-primary transition-all"
              spellCheck={false}
              placeholder="// Start coding here..."
            />
          </div>

          <div className="border-t border-border p-4 h-64 overflow-y-auto bg-card">
            <h4 className="font-bold mb-3 text-primary">Test Results</h4>
            {consoleOutput && (
              <div className="mb-4 p-3 bg-muted/50 rounded-lg font-mono text-sm whitespace-pre-wrap">
                {consoleOutput}
              </div>
            )}
            {testResults.length > 0 ? (
              <div className="space-y-3">
                {testResults.map(result => (
                  <div key={result.id} className={`game-card ${result.passed ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                    <div className="flex justify-between">
                      <span className="font-bold text-sm">{result.passed ? '✅ Passed' : '❌ Failed'}</span>
                      {result.error && <span className="text-xs text-red-500">{result.error}</span>}
                    </div>
                    <div className="mt-2 text-sm font-mono">
                      <div><span className="font-bold text-foreground/70">Input:</span> <code className="text-primary">{result.input}</code></div>
                      <div><span className="font-bold text-foreground/70">Expected:</span> <code className="text-green-500">{result.expectedOutput}</code></div>
                      {result.actualOutput && <div><span className="font-bold text-foreground/70">Actual:</span> <code className={result.passed ? 'text-green-500' : 'text-red-500'}>{result.actualOutput}</code></div>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="game-card bg-muted/30 text-center py-6">
                <p className="text-foreground/70">Click &quot;Run Code&quot; to test your solution</p>
                <p className="text-sm text-foreground/50 mt-2">
                  {problem.testCases.filter(tc => !tc.isHidden).length} visible • {problem.testCases.filter(tc => tc.isHidden).length} hidden test cases
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
