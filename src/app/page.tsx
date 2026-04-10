import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Modern Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <span className="text-xl font-bold text-white">&lt;/&gt;</span>
              </div>
              <span className="text-xl font-black gradient-text">Goblin Coder</span>
            </Link>
            
            <nav className="flex items-center gap-6">
              <Link href="/problems" className="nav-link hidden md:block">
                Problems
              </Link>
              <Link href="/leaderboard" className="nav-link hidden md:block">
                Leaderboard
              </Link>
              <Link href="/login" className="nav-link hidden sm:block">
                Sign In
              </Link>
              <Link href="/register" className="btn-primary text-sm px-6 py-2.5">
                Get Started
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto pt-20 pb-32">
            <h1 className="text-5xl md:text-7xl font-black mb-6 gradient-text leading-tight">
              Master Coding Interviews
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-foreground/80 leading-relaxed">
              Practice problems from &quot;Modern Coding Interviews&quot; with real-time feedback, 
              interactive coding challenges, and track your progress to land your dream job.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/problems" className="btn-primary text-lg px-10 py-4">
                Start Practicing Free
              </Link>
              <Link href="/leaderboard" className="btn-outline text-lg px-10 py-4">
                View Leaderboard
              </Link>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-foreground/60">
              <div className="flex items-center gap-2">
                <span className="text-accent">✓</span>
                <span>No signup required</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent">✓</span>
                <span>100% Free</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent">✓</span>
                <span>100+ Problems</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container-custom py-20 bg-background">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
          Everything You Need to Ace Your Interview
        </h2>
        <p className="text-center text-foreground/60 mb-16 text-lg">
          A comprehensive platform built for interview success
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="game-card p-8 hover:border-primary/50">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">189+ Problems</h3>
            <p className="text-foreground/70 leading-relaxed">
              Practice coding problems directly from &quot;Modern Coding Interviews&quot; with varying difficulty levels.
            </p>
          </div>
          
          <div className="game-card p-8 hover:border-secondary/50">
            <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Real-time Testing</h3>
            <p className="text-foreground/70 leading-relaxed">
              Run your code against test cases and get instant feedback on your solutions.
            </p>
          </div>
          
          <div className="game-card p-8 hover:border-accent/50">
            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Track Progress</h3>
            <p className="text-foreground/70 leading-relaxed">
              Monitor your improvement and compete on the leaderboard with other developers.
            </p>
          </div>
          
          <div className="game-card p-8 hover:border-primary/50">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Behavioral Questions</h3>
            <p className="text-foreground/70 leading-relaxed">
              Prepare for the soft skills portion with STAR framework guidance and example answers.
            </p>
          </div>
          
          <div className="game-card p-8 hover:border-secondary/50">
            <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Big O Analysis</h3>
            <p className="text-foreground/70 leading-relaxed">
              Master time and space complexity with interactive examples and clear explanations.
            </p>
          </div>
          
          <div className="game-card p-8 hover:border-accent/50">
            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Progressive Hints</h3>
            <p className="text-foreground/70 leading-relaxed">
              Get unstuck with carefully crafted hints that guide you without giving away the solution.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container-custom py-20 bg-background">
        <div className="game-card p-12 md:p-16 text-center bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 border-primary/20">
          <h2 className="text-4xl md:text-5xl font-black mb-6 gradient-text">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-10 text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Join thousands of developers mastering their interview skills. No credit card required, start practicing immediately.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/problems" className="btn-primary text-lg px-10 py-4">
              Browse Problems
            </Link>
            <Link href="/register" className="btn-secondary text-lg px-10 py-4">
              Create Account
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 bg-muted/20">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-white">&lt;/&gt;</span>
                </div>
                <span className="font-bold text-lg">Goblin Coder</span>
              </div>
              <p className="text-sm text-foreground/60">
                Master coding interviews with practice problems from 0ktopus Consulting.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Practice</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/problems" className="text-foreground/60 hover:text-primary transition-colors">All Problems</Link></li>
                <li><Link href="/leaderboard" className="text-foreground/60 hover:text-primary transition-colors">Leaderboard</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Account</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/login" className="text-foreground/60 hover:text-primary transition-colors">Sign In</Link></li>
                <li><Link href="/register" className="text-foreground/60 hover:text-primary transition-colors">Register</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.goblincoder.io" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">Join The Movement</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/50 pt-8 text-center text-sm text-foreground/60">
            <p>Based on &quot;Modern Coding Interviews&quot; by 0ktopus Consulting</p>
            <p className="mt-2">For Your purposes • © 2026 0ktopus Consulting</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
