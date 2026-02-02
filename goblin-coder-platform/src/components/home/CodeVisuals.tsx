'use client';

import { useEffect, useState } from 'react';

// Animated code snippets that rotate
const CODE_SNIPPETS = [
  {
    language: 'Python',
    code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
  },
  {
    language: 'JavaScript',
    code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  return merge(left, right);
}`,
  },
  {
    language: 'Java',
    code: `public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
  },
];

// Floating code cards component
function FloatingCodeCard({ 
  snippet, 
  position, 
  delay 
}: { 
  snippet: typeof CODE_SNIPPETS[0]; 
  position: string;
  delay: string;
}) {
  return (
    <div 
      className={`absolute ${position} w-64 md:w-80 opacity-20 hover:opacity-40 transition-opacity duration-500 pointer-events-none`}
      style={{ animationDelay: delay }}
    >
      <div className="bg-[#1e1e1e] rounded-lg p-4 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-auto text-xs text-gray-500">{snippet.language}</span>
        </div>
        <pre className="text-xs text-gray-400 overflow-hidden font-mono">
          <code>{snippet.code.slice(0, 200)}...</code>
        </pre>
      </div>
    </div>
  );
}

// Animated binary tree visualization
function BinaryTreeVisual() {
  return (
    <svg className="w-full h-48 opacity-10" viewBox="0 0 200 100">
      {/* Edges */}
      <line x1="100" y1="20" x2="50" y2="50" stroke="currentColor" strokeWidth="2" className="text-primary" />
      <line x1="100" y1="20" x2="150" y2="50" stroke="currentColor" strokeWidth="2" className="text-primary" />
      <line x1="50" y1="50" x2="25" y2="80" stroke="currentColor" strokeWidth="2" className="text-secondary" />
      <line x1="50" y1="50" x2="75" y2="80" stroke="currentColor" strokeWidth="2" className="text-secondary" />
      <line x1="150" y1="50" x2="125" y2="80" stroke="currentColor" strokeWidth="2" className="text-secondary" />
      <line x1="150" y1="50" x2="175" y2="80" stroke="currentColor" strokeWidth="2" className="text-secondary" />
      
      {/* Nodes */}
      <circle cx="100" cy="20" r="12" className="fill-primary" />
      <circle cx="50" cy="50" r="10" className="fill-secondary" />
      <circle cx="150" cy="50" r="10" className="fill-secondary" />
      <circle cx="25" cy="80" r="8" className="fill-accent" />
      <circle cx="75" cy="80" r="8" className="fill-accent" />
      <circle cx="125" cy="80" r="8" className="fill-accent" />
      <circle cx="175" cy="80" r="8" className="fill-accent" />
      
      {/* Node labels */}
      <text x="100" y="24" textAnchor="middle" className="fill-white text-xs font-bold">8</text>
      <text x="50" y="54" textAnchor="middle" className="fill-white text-xs font-bold">4</text>
      <text x="150" y="54" textAnchor="middle" className="fill-white text-xs font-bold">12</text>
      <text x="25" y="84" textAnchor="middle" className="fill-white text-[10px] font-bold">2</text>
      <text x="75" y="84" textAnchor="middle" className="fill-white text-[10px] font-bold">6</text>
      <text x="125" y="84" textAnchor="middle" className="fill-white text-[10px] font-bold">10</text>
      <text x="175" y="84" textAnchor="middle" className="fill-white text-[10px] font-bold">14</text>
    </svg>
  );
}

// Typing animation for terminal
function TerminalTyping() {
  const [text, setText] = useState('');
  const fullText = '$ node solution.js\n✓ All test cases passed!\n\nTime: O(n log n)\nSpace: O(n)';
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        index = 0;
        setTimeout(() => setText(''), 2000);
      }
    }, 50);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-sm border border-gray-800">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-800">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <span className="ml-2 text-gray-500 text-xs">terminal</span>
      </div>
      <pre className="text-green-400 whitespace-pre-wrap min-h-[100px]">
        {text}
        <span className="animate-pulse">▋</span>
      </pre>
    </div>
  );
}

// Main hero visual component
export function HeroVisual() {
  return (
    <div className="relative">
      {/* Floating code cards - hidden on mobile */}
      <div className="hidden lg:block">
        <FloatingCodeCard 
          snippet={CODE_SNIPPETS[0]} 
          position="top-0 -left-20" 
          delay="0s"
        />
        <FloatingCodeCard 
          snippet={CODE_SNIPPETS[1]} 
          position="top-20 -right-16" 
          delay="0.5s"
        />
        <FloatingCodeCard 
          snippet={CODE_SNIPPETS[2]} 
          position="bottom-10 -left-10" 
          delay="1s"
        />
      </div>
    </div>
  );
}

// Code showcase section
export function CodeShowcase() {
  const [activeSnippet, setActiveSnippet] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSnippet((prev) => (prev + 1) % CODE_SNIPPETS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-16 overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Description */}
          <div>
            <p className="text-sm font-semibold text-primary mb-2">REAL INTERVIEW PROBLEMS</p>
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Practice Like It&apos;s the Real Thing
            </h2>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              Our problems are curated from actual FAANG interviews. Write code in your preferred 
              language, test against edge cases, and get instant feedback on your solution&apos;s 
              time and space complexity.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Multiple Languages</h4>
                  <p className="text-sm text-foreground/60">Python, JavaScript, Java, C++, and more</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Instant Execution</h4>
                  <p className="text-sm text-foreground/60">Run your code against test cases in milliseconds</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Complexity Analysis</h4>
                  <p className="text-sm text-foreground/60">Understand Big O of your solutions</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Code & Terminal */}
          <div className="space-y-4">
            {/* Code Editor Mock */}
            <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-gray-800">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#2d2d2d] border-b border-gray-800">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="flex gap-1 ml-4">
                  {CODE_SNIPPETS.map((snippet, idx) => (
                    <button
                      key={snippet.language}
                      onClick={() => setActiveSnippet(idx)}
                      className={`px-3 py-1 text-xs rounded transition-colors ${
                        activeSnippet === idx 
                          ? 'bg-[#1e1e1e] text-white' 
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      {snippet.language}
                    </button>
                  ))}
                </div>
              </div>
              <pre className="p-4 text-sm font-mono overflow-x-auto">
                <code className="text-gray-300">
                  {CODE_SNIPPETS[activeSnippet].code.split('\n').map((line, idx) => (
                    <div key={idx} className="flex">
                      <span className="text-gray-600 w-8 flex-shrink-0 select-none">{idx + 1}</span>
                      <span dangerouslySetInnerHTML={{ __html: highlightCode(line) }} />
                    </div>
                  ))}
                </code>
              </pre>
            </div>

            {/* Terminal Output */}
            <TerminalTyping />
          </div>
        </div>

        {/* Data structure visuals */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="game-card p-6 text-center">
            <BinaryTreeVisual />
            <h4 className="font-bold mt-4">Binary Search Trees</h4>
            <p className="text-sm text-foreground/60">Master tree traversal algorithms</p>
          </div>
          
          <div className="game-card p-6 text-center">
            <div className="flex justify-center items-end gap-1 h-48 opacity-30">
              {[40, 70, 30, 90, 50, 80, 60].map((height, idx) => (
                <div
                  key={idx}
                  className="w-6 bg-gradient-to-t from-primary to-secondary rounded-t transition-all hover:opacity-100"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <h4 className="font-bold mt-4">Sorting Algorithms</h4>
            <p className="text-sm text-foreground/60">Quicksort, mergesort, and more</p>
          </div>
          
          <div className="game-card p-6 text-center">
            <div className="flex justify-center items-center h-48 opacity-30">
              <div className="grid grid-cols-4 gap-1">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-8 h-8 rounded flex items-center justify-center text-xs font-mono ${
                      [0, 5, 10, 15].includes(idx) ? 'bg-accent text-white' : 'bg-muted'
                    }`}
                  >
                    {idx}
                  </div>
                ))}
              </div>
            </div>
            <h4 className="font-bold mt-4">Dynamic Programming</h4>
            <p className="text-sm text-foreground/60">Optimize with memoization</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple syntax highlighting
function highlightCode(line: string): string {
  // Use placeholders to avoid regex conflicts with inserted HTML
  const tokens: { placeholder: string; html: string }[] = [];
  let tokenIndex = 0;
  
  const createPlaceholder = (html: string): string => {
    const placeholder = `__TOKEN_${tokenIndex++}__`;
    tokens.push({ placeholder, html });
    return placeholder;
  };
  
  let result = line
    // Keywords
    .replace(/\b(def|function|public|private|return|if|else|while|for|const|let|var|class|new)\b/g, (match) => 
      createPlaceholder(`<span class="text-purple-400">${match}</span>`)
    )
    // Types
    .replace(/\b(int|void|ListNode|String|boolean)\b/g, (match) => 
      createPlaceholder(`<span class="text-blue-400">${match}</span>`)
    )
    // Numbers (only match standalone numbers, not in placeholders)
    .replace(/(?<!_)\b(\d+)\b(?!_)/g, (match) => 
      createPlaceholder(`<span class="text-orange-400">${match}</span>`)
    )
    // Comments
    .replace(/(#.*$|\/\/.*$)/gm, (match) => 
      createPlaceholder(`<span class="text-gray-500">${match}</span>`)
    )
    // Strings
    .replace(/(".*?"|'.*?')/g, (match) => 
      createPlaceholder(`<span class="text-green-400">${match}</span>`)
    )
    // Special keywords
    .replace(/\b(self|this|null|None|true|false|True|False)\b/g, (match) => 
      createPlaceholder(`<span class="text-cyan-400">${match}</span>`)
    );
  
  // Replace all placeholders with actual HTML
  tokens.forEach(({ placeholder, html }) => {
    result = result.replace(placeholder, html);
  });
  
  return result;
}

// Main CodeVisuals export (combines CodeShowcase with visual elements)
export function CodeVisuals() {
  return <CodeShowcase />;
}
