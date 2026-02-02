import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

// Mock leaderboard data
const mockLeaderboard = [
  { rank: 1, userName: 'Alice Chen', score: 2850, problemsSolved: 95 },
  { rank: 2, userName: 'Bob Smith', score: 2720, problemsSolved: 91 },
  { rank: 3, userName: 'Carol Wang', score: 2650, problemsSolved: 88 },
  { rank: 4, userName: 'David Lee', score: 2580, problemsSolved: 86 },
  { rank: 5, userName: 'Eve Johnson', score: 2490, problemsSolved: 83 },
  { rank: 6, userName: 'Frank Brown', score: 2410, problemsSolved: 80 },
  { rank: 7, userName: 'Grace Davis', score: 2320, problemsSolved: 77 },
  { rank: 8, userName: 'Henry Wilson', score: 2250, problemsSolved: 75 },
  { rank: 9, userName: 'Iris Martinez', score: 2180, problemsSolved: 72 },
  { rank: 10, userName: 'Jack Taylor', score: 2090, problemsSolved: 69 },
];

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
              <Link href="/" className="nav-link hidden sm:block">
                Home
              </Link>
              <Link href="/problems" className="nav-link">
                Problems
              </Link>
              <Link href="/leaderboard" className="nav-link text-primary">
                Leaderboard
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      <div className="container-custom py-12">
        <div className="mb-12 text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h1 className="text-5xl font-black mb-4 gradient-text">
            Leaderboard
          </h1>
          <p className="text-xl text-foreground/70">
            Top performers ranked by problems solved and total score
          </p>
        </div>

        {/* Leaderboard Table */}
        <div className="game-card overflow-hidden max-w-4xl mx-auto mb-12">
          <div className="overflow-x-auto">
            <table className="table-gaming">
              <thead>
                <tr>
                  <th className="px-6 py-4 text-left">Rank</th>
                  <th className="px-6 py-4 text-left">Player</th>
                  <th className="px-6 py-4 text-right">Score</th>
                  <th className="px-6 py-4 text-right hidden sm:table-cell">Problems Solved</th>
                </tr>
              </thead>
              <tbody>
                {mockLeaderboard.map((entry) => (
                  <tr 
                    key={entry.rank} 
                    className={entry.rank <= 3 ? 'bg-primary/5' : ''}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {entry.rank === 1 && <span className="text-2xl">🥇</span>}
                        {entry.rank === 2 && <span className="text-2xl">🥈</span>}
                        {entry.rank === 3 && <span className="text-2xl">🥉</span>}
                        {entry.rank > 3 && (
                          <span className="font-bold text-xl text-foreground/60">
                            #{entry.rank}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                          {entry.userName.charAt(0)}
                        </div>
                        <span className="font-bold text-lg">
                          {entry.userName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-bold text-2xl text-primary">
                        {entry.score.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right hidden sm:table-cell">
                      <span className="text-xl text-foreground/70">
                        {entry.problemsSolved}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Scoring Info */}
        <div className="game-card bg-secondary/10 border-secondary/30 p-8 max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <span className="text-4xl">📊</span>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4 text-secondary">
                How Scoring Works
              </h3>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex items-center gap-2">
                  <span className="badge-easy text-xs">EASY</span>
                  <span>10 points per problem</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="badge-medium text-xs">MEDIUM</span>
                  <span>25 points per problem</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="badge-hard text-xs">HARD</span>
                  <span>50 points per problem</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">💡</span>
                  <span>Bonus points for solving without hints</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent">🔥</span>
                  <span>Streak bonuses for consecutive daily practice</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
