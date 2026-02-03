'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { INITIAL_PROBLEMS } from '@/data/problems';
import { useProgress } from '@/hooks/useProgress';

// Thematic groupings with icons and descriptions
const THEMATIC_GROUPS = [
  {
    id: 'fundamentals',
    name: '🏗️ Data Structure Fundamentals',
    description: 'Master the building blocks of programming',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    categories: ['Arrays and Strings', 'Linked Lists', 'Stacks and Queues'],
  },
  {
    id: 'trees-graphs',
    name: '🌳 Trees & Graphs',
    description: 'Navigate hierarchical and networked data',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    categories: ['Trees and Graphs'],
  },
  {
    id: 'algorithms',
    name: '⚡ Algorithms & Optimization',
    description: 'Sorting, searching, and efficient solutions',
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    categories: ['Sorting and Searching', 'Recursion and Dynamic Programming'],
  },
  {
    id: 'math-logic',
    name: '🧮 Math & Logic',
    description: 'Brain teasers and mathematical thinking',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    categories: ['Math and Logic', 'Bit Manipulation'],
  },
  {
    id: 'system-design',
    name: '🏛️ System Design & OOP',
    description: 'Architecture and design patterns',
    color: 'from-indigo-500 to-violet-500',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/30',
    categories: ['System Design', 'Object-Oriented Design'],
  },
  {
    id: 'challenge',
    name: '🔥 Challenge Zone',
    description: 'Test your skills with advanced problems',
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    categories: ['Hard Problems', 'Moderate Problems'],
  },
];

export default function ProblemsPage() {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['fundamentals']);
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const { getStatus, getStatsForSlugs, getStats, isLoaded, resetAllProgress } = useProgress();

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const getProblemsForGroup = (categories: string[]) => {
    return INITIAL_PROBLEMS.filter(p => {
      const matchesCategory = categories.includes(p.category);
      const matchesSearch = searchQuery === '' || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty = !difficultyFilter || p.difficulty === difficultyFilter;
      const status = getStatus(p.slug);
      const matchesStatus = !statusFilter || status === statusFilter;
      return matchesCategory && matchesSearch && matchesDifficulty && matchesStatus;
    });
  };

  const getDifficultyStats = (problems: typeof INITIAL_PROBLEMS) => ({
    easy: problems.filter(p => p.difficulty === 'EASY').length,
    medium: problems.filter(p => p.difficulty === 'MEDIUM').length,
    hard: problems.filter(p => p.difficulty === 'HARD').length,
  });

  const overallStats = getStats();

  return (
    <MainLayout>
      <div className="p-6 lg:p-8">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">
            Problem Library
          </h1>
          <p className="text-lg text-foreground/70">
            {INITIAL_PROBLEMS.length} problems from &quot;Goblin Coder&quot; organized by theme
          </p>
          
          {/* Overall Progress Bar */}
          {isLoaded && overallStats.solved > 0 && (
            <div className="mt-4 max-w-md">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-foreground/70">Overall Progress</span>
                <span className="font-bold text-primary">
                  {overallStats.solved} / {INITIAL_PROBLEMS.length} solved
                </span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${(overallStats.solved / INITIAL_PROBLEMS.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Stats Bar - Now with Progress */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <button 
            onClick={() => { setDifficultyFilter(null); setStatusFilter(null); }}
            className={`game-card p-4 text-center transition-all ${!difficultyFilter && !statusFilter ? 'ring-2 ring-primary' : ''}`}
          >
            <div className="text-3xl font-bold mb-1">{INITIAL_PROBLEMS.length}</div>
            <div className="text-sm text-foreground/70">All Problems</div>
          </button>
          <button 
            onClick={() => { setStatusFilter(statusFilter === 'solved' ? null : 'solved'); setDifficultyFilter(null); }}
            className={`game-card p-4 text-center transition-all ${statusFilter === 'solved' ? 'ring-2 ring-green-500' : ''}`}
          >
            <div className="text-3xl font-bold mb-1 text-green-500">
              {isLoaded ? overallStats.solved : '-'}
            </div>
            <div className="text-sm text-foreground/70">✅ Solved</div>
          </button>
          <button 
            onClick={() => { setStatusFilter(statusFilter === 'attempted' ? null : 'attempted'); setDifficultyFilter(null); }}
            className={`game-card p-4 text-center transition-all ${statusFilter === 'attempted' ? 'ring-2 ring-yellow-500' : ''}`}
          >
            <div className="text-3xl font-bold mb-1 text-yellow-500">
              {isLoaded ? overallStats.attempted : '-'}
            </div>
            <div className="text-sm text-foreground/70">🔄 Attempted</div>
          </button>
          <button 
            onClick={() => { setStatusFilter(statusFilter === 'unsolved' ? null : 'unsolved'); setDifficultyFilter(null); }}
            className={`game-card p-4 text-center transition-all ${statusFilter === 'unsolved' ? 'ring-2 ring-gray-500' : ''}`}
          >
            <div className="text-3xl font-bold mb-1 text-foreground/50">
              {isLoaded ? INITIAL_PROBLEMS.length - overallStats.solved - overallStats.attempted : '-'}
            </div>
            <div className="text-sm text-foreground/70">📝 Todo</div>
          </button>
          <button 
            onClick={() => setDifficultyFilter(difficultyFilter === 'HARD' ? null : 'HARD')}
            className={`game-card p-4 text-center transition-all ${difficultyFilter === 'HARD' ? 'ring-2 ring-red-500' : ''}`}
          >
            <div className="text-3xl font-bold mb-1 text-red-500">
              {INITIAL_PROBLEMS.filter(p => p.difficulty === 'HARD').length}
            </div>
            <div className="text-sm text-foreground/70">🔥 Hard</div>
          </button>
        </div>

        {/* Search Bar */}
        <div className="game-card p-4 mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Search problems by name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-lg"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Thematic Groups */}
        <div className="space-y-6">
          {THEMATIC_GROUPS.map((group) => {
            const problems = getProblemsForGroup(group.categories);
            const allGroupProblems = INITIAL_PROBLEMS.filter(p => group.categories.includes(p.category));
            const stats = getDifficultyStats(problems);
            const isExpanded = expandedGroups.includes(group.id);
            const progressStats = getStatsForSlugs(allGroupProblems.map(p => p.slug));

            if (problems.length === 0) return null;

            return (
              <div 
                key={group.id}
                id={group.id}
                className={`game-card overflow-hidden border-2 ${group.borderColor}`}
              >
                {/* Group Header */}
                <button
                  onClick={() => toggleGroup(group.id)}
                  className={`w-full p-6 text-left ${group.bgColor} hover:opacity-90 transition-opacity`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h2 className={`text-2xl font-bold mb-1 bg-gradient-to-r ${group.color} bg-clip-text text-transparent`}>
                        {group.name}
                      </h2>
                      <p className="text-foreground/70">{group.description}</p>
                      
                      {/* Progress Bar for Group */}
                      {isLoaded && (
                        <div className="mt-3">
                          <div className="flex items-center gap-2 text-sm mb-1">
                            <span className="text-foreground/60">
                              {progressStats.solved}/{allGroupProblems.length} completed
                            </span>
                            {progressStats.attempted > 0 && (
                              <span className="text-yellow-500">
                                • {progressStats.attempted} in progress
                              </span>
                            )}
                          </div>
                          <div className="h-2 bg-background/30 rounded-full overflow-hidden max-w-xs">
                            <div className="h-full flex">
                              <div 
                                className="bg-green-500 transition-all duration-500"
                                style={{ width: `${progressStats.percentage}%` }}
                              />
                              <div 
                                className="bg-yellow-500/70 transition-all duration-500"
                                style={{ width: `${(progressStats.attempted / allGroupProblems.length) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-2 mt-3">
                        {group.categories.map(cat => (
                          <span key={cat} className="px-2 py-1 text-xs bg-background/50 rounded-full">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right hidden md:block">
                        <div className="text-2xl font-bold">{problems.length}</div>
                        <div className="text-xs text-foreground/60">problems</div>
                      </div>
                      <div className="hidden md:flex gap-2">
                        {stats.easy > 0 && (
                          <span className="px-2 py-1 text-xs bg-green-500/20 text-green-500 rounded-full">
                            {stats.easy} Easy
                          </span>
                        )}
                        {stats.medium > 0 && (
                          <span className="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-500 rounded-full">
                            {stats.medium} Med
                          </span>
                        )}
                        {stats.hard > 0 && (
                          <span className="px-2 py-1 text-xs bg-red-500/20 text-red-500 rounded-full">
                            {stats.hard} Hard
                          </span>
                        )}
                      </div>
                      <div className={`text-2xl transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        ▼
                      </div>
                    </div>
                  </div>
                </button>

                {/* Problems Grid */}
                {isExpanded && (
                  <div className="p-6 border-t border-border/30">
                    {group.categories.map(category => {
                      const categoryProblems = problems.filter(p => p.category === category);
                      if (categoryProblems.length === 0) return null;

                      return (
                        <div key={category} className="mb-6 last:mb-0">
                          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary"></span>
                            {category}
                            <span className="text-sm font-normal text-foreground/50">
                              ({categoryProblems.length})
                            </span>
                          </h3>
                          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {categoryProblems.map((problem) => {
                              const status = getStatus(problem.slug);
                              return (
                                <Link
                                  key={problem.id}
                                  href={`/problems/${problem.slug}`}
                                  className="group block"
                                >
                                  <div className={`p-4 rounded-xl bg-background/50 border border-border/30 hover:border-primary/50 hover:bg-primary/5 transition-all relative ${
                                    status === 'solved' ? 'border-green-500/50 bg-green-500/5' : 
                                    status === 'attempted' ? 'border-yellow-500/50 bg-yellow-500/5' : ''
                                  }`}>
                                    {/* Status Badge */}
                                    {status !== 'unsolved' && (
                                      <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                                        status === 'solved' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-black'
                                      }`}>
                                        {status === 'solved' ? '✓' : '…'}
                                      </div>
                                    )}
                                    
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                      <h4 className="font-semibold group-hover:text-primary transition-colors line-clamp-1">
                                        {problem.title}
                                      </h4>
                                      <span className={`shrink-0 px-2 py-0.5 text-xs rounded-full ${
                                        problem.difficulty === 'EASY' 
                                          ? 'bg-green-500/20 text-green-500'
                                          : problem.difficulty === 'MEDIUM'
                                          ? 'bg-yellow-500/20 text-yellow-500'
                                          : 'bg-red-500/20 text-red-500'
                                      }`}>
                                        {problem.difficulty}
                                      </span>
                                    </div>
                                    <p className="text-sm text-foreground/60 line-clamp-2">
                                      {problem.description.substring(0, 80)}...
                                    </p>
                                    <div className="flex items-center gap-2 mt-2 text-xs text-foreground/50">
                                      <span>📝 {problem.testCases.length} tests</span>
                                      <span>•</span>
                                      <span>💡 {problem.hints.length} hints</span>
                                    </div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Jump Navigation - with progress */}
        <div className="fixed bottom-6 right-6 hidden lg:block">
          <div className="game-card p-3 shadow-2xl">
            <div className="text-xs font-semibold text-foreground/50 mb-2 px-2">QUICK JUMP</div>
            <div className="space-y-1">
              {THEMATIC_GROUPS.map(group => {
                const allGroupProblems = INITIAL_PROBLEMS.filter(p => group.categories.includes(p.category));
                const count = getProblemsForGroup(group.categories).length;
                const progressStats = getStatsForSlugs(allGroupProblems.map(p => p.slug));
                if (count === 0) return null;
                return (
                  <button
                    key={group.id}
                    onClick={() => {
                      if (!expandedGroups.includes(group.id)) {
                        toggleGroup(group.id);
                      }
                      document.getElementById(group.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full text-left px-3 py-1.5 text-sm rounded-lg hover:bg-primary/10 transition-colors ${
                      expandedGroups.includes(group.id) ? 'bg-primary/10 text-primary' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{group.name.split(' ').slice(0, 2).join(' ')}</span>
                      {isLoaded && progressStats.solved > 0 && (
                        <span className="text-xs text-green-500 ml-2">
                          {progressStats.percentage}%
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            
            {/* Reset Progress Button */}
            {isLoaded && overallStats.solved + overallStats.attempted > 0 && (
              <div className="mt-3 pt-3 border-t border-border/30">
                <button
                  onClick={() => {
                    if (confirm('Reset all progress? This cannot be undone.')) {
                      resetAllProgress();
                    }
                  }}
                  className="w-full text-xs text-red-500/70 hover:text-red-500 transition-colors"
                >
                  Reset Progress
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
