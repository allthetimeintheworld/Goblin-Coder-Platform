'use client';

import { useState, useEffect, useCallback } from 'react';

// Two Sum problem visualization
const INITIAL_ARRAY = [2, 7, 11, 15, 1, 8];
const TARGET = 9;

interface Step {
  description: string;
  currentIndex: number;
  checkingIndex: number | null;
  hashMap: Record<number, number>;
  found: boolean;
  foundPair: [number, number] | null;
  code: string;
}

const CODE_TEMPLATE = `function twoSum(nums, target) {
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(nums[i], i);
  }
  
  return [];
}`;

export function AnimatedCodeDemo() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [steps, setSteps] = useState<Step[]>([]);

  // Generate steps for the two sum algorithm
  useEffect(() => {
    const generatedSteps: Step[] = [];
    const hashMap: Record<number, number> = {};
    
    generatedSteps.push({
      description: 'Initialize empty hash map to store seen values',
      currentIndex: -1,
      checkingIndex: null,
      hashMap: {},
      found: false,
      foundPair: null,
      code: 'const map = new Map();',
    });

    for (let i = 0; i < INITIAL_ARRAY.length; i++) {
      const num = INITIAL_ARRAY[i];
      const complement = TARGET - num;
      
      // Check if complement exists
      generatedSteps.push({
        description: `Check if complement (${TARGET} - ${num} = ${complement}) exists in map`,
        currentIndex: i,
        checkingIndex: null,
        hashMap: { ...hashMap },
        found: false,
        foundPair: null,
        code: `const complement = ${TARGET} - ${num}; // = ${complement}`,
      });

      if (hashMap[complement] !== undefined) {
        generatedSteps.push({
          description: `✅ Found! ${complement} exists at index ${hashMap[complement]}. Return [${hashMap[complement]}, ${i}]`,
          currentIndex: i,
          checkingIndex: hashMap[complement],
          hashMap: { ...hashMap },
          found: true,
          foundPair: [hashMap[complement], i],
          code: `return [${hashMap[complement]}, ${i}]; // Found pair!`,
        });
        break;
      } else {
        hashMap[num] = i;
        generatedSteps.push({
          description: `${complement} not in map. Add ${num} → index ${i} to hash map`,
          currentIndex: i,
          checkingIndex: null,
          hashMap: { ...hashMap },
          found: false,
          foundPair: null,
          code: `map.set(${num}, ${i});`,
        });
      }
    }

    setSteps(generatedSteps);
  }, []);

  // Auto-play animation
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          // Reset after a pause
          setTimeout(() => setCurrentStep(0), 2000);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying, steps.length]);

  const step = steps[currentStep] || steps[0];

  const handlePrevious = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1));
  }, [steps.length]);

  if (steps.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="game-card overflow-hidden">
        {/* Problem Header */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <span className="badge-easy text-xs">Easy</span>
              <h3 className="text-xl font-bold mt-2">Two Sum</h3>
              <p className="text-sm text-muted-foreground">
                Find two numbers that add up to target = {TARGET}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
              >
                {isPlaying ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-0 divide-x divide-border">
          {/* Visualization Panel */}
          <div className="p-6 bg-muted/20">
            <h4 className="text-sm font-semibold text-muted-foreground mb-4">VISUALIZATION</h4>
            
            {/* Array Display */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground mb-2">Input Array:</p>
              <div className="flex gap-2 flex-wrap">
                {INITIAL_ARRAY.map((num, idx) => (
                  <div
                    key={idx}
                    className={`
                      w-12 h-12 rounded-lg flex flex-col items-center justify-center font-mono text-sm font-bold
                      transition-all duration-300
                      ${step?.currentIndex === idx 
                        ? 'bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/30' 
                        : step?.checkingIndex === idx
                          ? 'bg-accent text-accent-foreground scale-110 shadow-lg shadow-accent/30'
                          : step?.foundPair?.includes(idx)
                            ? 'bg-green-500 text-white scale-110'
                            : 'bg-card border border-border'
                      }
                    `}
                  >
                    <span>{num}</span>
                    <span className="text-[10px] opacity-60">i={idx}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hash Map Display */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground mb-2">Hash Map (value → index):</p>
              <div className="flex gap-2 flex-wrap min-h-[48px]">
                {Object.keys(step?.hashMap || {}).length === 0 ? (
                  <span className="text-sm text-muted-foreground italic">Empty</span>
                ) : (
                  Object.entries(step?.hashMap || {}).map(([value, index]) => (
                    <div
                      key={value}
                      className="px-3 py-2 bg-secondary/20 border border-secondary/30 rounded-lg text-sm font-mono animate-in fade-in slide-in-from-bottom-2 duration-300"
                    >
                      {value} → {index}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Step Description */}
            <div className={`
              p-4 rounded-lg border
              ${step?.found 
                ? 'bg-green-500/10 border-green-500/30 text-green-600 dark:text-green-400' 
                : 'bg-card border-border'
              }
            `}>
              <p className="text-sm font-medium">
                {step?.description}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Step {currentStep + 1} of {steps.length}</span>
                <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
              </div>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Code Panel */}
          <div className="p-6 bg-[#1e1e1e] text-gray-300">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-gray-500">CODE</h4>
              <div className="flex items-center gap-1">
                <button 
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="p-1.5 rounded hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button 
                  onClick={handleNext}
                  disabled={currentStep === steps.length - 1}
                  className="p-1.5 rounded hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
            
            <pre className="text-sm font-mono overflow-x-auto">
              <code>
                {CODE_TEMPLATE.split('\n').map((line, idx) => (
                  <div 
                    key={idx}
                    className={`
                      px-2 -mx-2 transition-colors duration-200
                      ${step?.code && line.includes(step.code.split('//')[0].trim().slice(0, 15)) 
                        ? 'bg-yellow-500/20 border-l-2 border-yellow-500' 
                        : ''
                      }
                    `}
                  >
                    <span className="text-gray-600 mr-4 select-none">{String(idx + 1).padStart(2, ' ')}</span>
                    <span dangerouslySetInnerHTML={{ 
                      __html: highlightSyntax(line)
                    }} />
                  </div>
                ))}
              </code>
            </pre>

            {/* Current Operation */}
            <div className="mt-4 p-3 bg-gray-800 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-500 mb-1">Current Operation:</p>
              <code className="text-sm text-yellow-400">{step?.code}</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple syntax highlighting
function highlightSyntax(code: string): string {
  // Use placeholders to avoid regex conflicts with inserted HTML
  const tokens: { placeholder: string; html: string }[] = [];
  let tokenIndex = 0;
  
  const createPlaceholder = (html: string): string => {
    const placeholder = `__TOKEN_${tokenIndex++}__`;
    tokens.push({ placeholder, html });
    return placeholder;
  };
  
  let result = code
    // Keywords
    .replace(/\b(function|const|let|var|for|if|return|new)\b/g, (match) => 
      createPlaceholder(`<span class="text-purple-400">${match}</span>`)
    )
    // Methods
    .replace(/\b(Map|get|set|has)\b/g, (match) => 
      createPlaceholder(`<span class="text-yellow-300">${match}</span>`)
    )
    // Numbers (only match standalone numbers, not in placeholders)
    .replace(/(?<!_)\b(\d+)\b(?!_)/g, (match) => 
      createPlaceholder(`<span class="text-orange-400">${match}</span>`)
    )
    // Comments
    .replace(/(\/\/.*$)/gm, (match) => 
      createPlaceholder(`<span class="text-gray-500">${match}</span>`)
    )
    // Strings
    .replace(/(".*?"|'.*?')/g, (match) => 
      createPlaceholder(`<span class="text-green-400">${match}</span>`)
    );
  
  // Replace all placeholders with actual HTML
  tokens.forEach(({ placeholder, html }) => {
    result = result.replace(placeholder, html);
  });
  
  return result;
}
