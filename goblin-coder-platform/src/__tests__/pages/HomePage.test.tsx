import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

// Mock the ThemeToggle component since it uses context
jest.mock('@/components/theme-toggle', () => ({
  ThemeToggle: () => <button data-testid="theme-toggle">Theme Toggle</button>,
}));

describe('HomePage', () => {
  it('renders the main heading', () => {
    render(<HomePage />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(/master coding interviews/i);
  });

  it('renders the "Start Practicing" button', () => {
    render(<HomePage />);
    
    const button = screen.getByRole('link', { name: /start practicing free/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('href', '/problems');
  });

  it('renders the "View Leaderboard" button', () => {
    render(<HomePage />);
    
    const button = screen.getByRole('link', { name: /view leaderboard/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('href', '/leaderboard');
  });

  it('renders navigation links', () => {
    render(<HomePage />);
    
    // Check for Problems link in nav
    const problemsLinks = screen.getAllByRole('link', { name: /problems/i });
    expect(problemsLinks.length).toBeGreaterThan(0);
    
    // Check for Leaderboard link in nav
    const leaderboardLinks = screen.getAllByRole('link', { name: /leaderboard/i });
    expect(leaderboardLinks.length).toBeGreaterThan(0);
  });

  it('renders feature cards', () => {
    render(<HomePage />);
    
    // Check for feature titles - use getAllByText since text appears in multiple places
    expect(screen.getAllByText(/100\+ problems/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/real-time testing/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/track progress/i).length).toBeGreaterThan(0);
  });

  it('renders the site logo/branding', () => {
    render(<HomePage />);
    
    // Use getAllByText since branding appears multiple times
    const brandElements = screen.getAllByText(/goblin coder/i);
    expect(brandElements.length).toBeGreaterThan(0);
  });

  it('renders the CTA section', () => {
    render(<HomePage />);
    
    expect(screen.getByText(/ready to start your journey/i)).toBeInTheDocument();
  });

  it('renders footer with attribution', () => {
    render(<HomePage />);
    
    // Use getAllByText since attribution text appears in footer
    const attributionElements = screen.getAllByText(/destroying coding interviews/i);
    expect(attributionElements.length).toBeGreaterThan(0);
  });

  it('renders the theme toggle', () => {
    render(<HomePage />);
    
    const themeToggle = screen.getByTestId('theme-toggle');
    expect(themeToggle).toBeInTheDocument();
  });
});
