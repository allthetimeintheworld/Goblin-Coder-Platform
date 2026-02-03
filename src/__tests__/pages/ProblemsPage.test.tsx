
// Mock next-auth BEFORE imports
jest.mock('next-auth/react', () => ({
  useSession: jest.fn(() => ({
    data: null,
    status: 'unauthenticated',
  })),
}));

// Mock useProgress hook
jest.mock('@/hooks/useProgress', () => ({
  useProgress: jest.fn(() => ({
    progress: {},
    isLoaded: true,
    isSyncing: false,
    isAuthenticated: false,
    getStatus: jest.fn(() => 'unsolved'),
    markAsSolved: jest.fn(),
    markAsAttempted: jest.fn(),
    resetProgress: jest.fn(),
    resetAllProgress: jest.fn(),
    getStats: jest.fn(() => ({ solved: 0, attempted: 0, total: 0 })),
    getStatsForSlugs: jest.fn(() => ({ solved: 0, attempted: 0, total: 0, percentage: 0 })),
    syncWithDatabase: jest.fn(),
  })),
}));

// Mock the ThemeToggle component
jest.mock('@/components/theme-toggle', () => ({
  ThemeToggle: () => <button data-testid="theme-toggle">Theme Toggle</button>,
}));

import { render, screen, fireEvent } from '@testing-library/react';
import ProblemsPage from '@/app/problems/page';

describe('ProblemsPage', () => {
  it('renders the page heading', () => {
    render(<ProblemsPage />);
    
    // Look for the main heading specifically
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/problem library/i);
  });

  it('renders thematic groups', () => {
    render(<ProblemsPage />);
    
    // Should render thematic group headers
    expect(screen.getByText(/Data Structure Fundamentals/i)).toBeInTheDocument();
    expect(screen.getByText(/Trees & Graphs/i)).toBeInTheDocument();
    expect(screen.getByText(/Algorithms & Optimization/i)).toBeInTheDocument();
  });

  it('shows difficulty filter buttons', () => {
    render(<ProblemsPage />);
    
    // Should show difficulty filter options
    expect(screen.getByText(/All Problems/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Easy/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Medium/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Hard/i).length).toBeGreaterThan(0);
  });

  it('renders navigation sidebar with branding', () => {
    render(<ProblemsPage />);
    
    // Check for the site branding in the sidebar (now Goblin)
    const brandElements = screen.getAllByText(/Goblin/i);
    expect(brandElements.length).toBeGreaterThan(0);
  });

  it('renders search input', () => {
    render(<ProblemsPage />);
    
    // Search input should be present - look for the main page search specifically
    expect(screen.getByPlaceholderText(/search problems by name or keyword/i)).toBeInTheDocument();
  });

  it('expands fundamentals group by default and shows problems', () => {
    render(<ProblemsPage />);
    
    // Fundamentals group should be expanded by default
    // Look for a problem from Arrays and Strings category
    expect(screen.getByText(/Is Unique/i)).toBeInTheDocument();
  });

  it('can toggle group expansion', () => {
    render(<ProblemsPage />);
    
    // Find and click the Trees & Graphs header to expand it
    const treesHeader = screen.getByText(/Trees & Graphs/i);
    fireEvent.click(treesHeader.closest('button')!);
    
    // Now problems from Trees and Graphs should be visible
    expect(screen.getByText(/Minimal Tree/i)).toBeInTheDocument();
  });
});
