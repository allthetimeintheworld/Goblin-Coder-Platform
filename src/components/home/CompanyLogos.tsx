'use client';

import { useEffect, useRef } from 'react';

const COMPANIES = [
  { name: 'Google', color: '#4285F4' },
  { name: 'Meta', color: '#0668E1' },
  { name: 'Amazon', color: '#FF9900' },
  { name: 'Apple', color: '#555555' },
  { name: 'Microsoft', color: '#00A4EF' },
  { name: 'Netflix', color: '#E50914' },
  { name: 'Uber', color: '#000000' },
  { name: 'Airbnb', color: '#FF5A5F' },
  { name: 'Stripe', color: '#635BFF' },
  { name: 'Spotify', color: '#1DB954' },
  { name: 'Tesla', color: '#CC0000' },
  { name: 'Adobe', color: '#FF0000' },
  { name: 'Salesforce', color: '#00A1E0' },
  { name: 'Oracle', color: '#F80000' },
  { name: 'IBM', color: '#0F62FE' },
  { name: 'Intel', color: '#0071C5' },
];

// Simple text-based company display (no external logos needed)
function CompanyBadge({ name, color }: { name: string; color: string }) {
  return (
    <div 
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-all hover:scale-105"
      style={{ '--company-color': color } as React.CSSProperties}
    >
      <div 
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-sm font-semibold text-foreground/80">{name}</span>
    </div>
  );
}

export function CompanyLogos() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll animation
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPos = 0;
    const speed = 0.5;

    const scroll = () => {
      scrollPos += speed;
      if (scrollPos >= scrollContainer.scrollWidth / 2) {
        scrollPos = 0;
      }
      scrollContainer.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => { animationId = requestAnimationFrame(scroll); };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="py-16 bg-muted/30 border-y border-border/50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-primary mb-2">TRUSTED BY ENGINEERS AT</p>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground/90">
            Our users work at top companies worldwide
          </h3>
        </div>

        {/* Scrolling logos */}
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-hidden whitespace-nowrap pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Duplicate for infinite scroll effect */}
          {[...COMPANIES, ...COMPANIES].map((company, index) => (
            <CompanyBadge key={`${company.name}-${index}`} {...company} />
          ))}
        </div>

        {/* Partner Section with 42 */}
        <div className="mt-12 pt-10 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="text-center md:text-left">
              <p className="text-xs font-semibold text-muted-foreground mb-1">EDUCATIONAL PARTNER</p>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-foreground text-background rounded-xl flex items-center justify-center font-black text-2xl">
                  42
                </div>
                <div>
                  <p className="font-bold text-lg">42 School Network</p>
                  <p className="text-sm text-muted-foreground">Peer-to-peer coding education</p>
                </div>
              </div>
            </div>
            
            <div className="hidden md:block w-px h-16 bg-border/50" />
            
            <div className="text-center md:text-left max-w-md">
              <p className="text-sm text-foreground/70">
                Inspired by the innovative peer-learning methodology of 
                <span className="font-semibold text-foreground"> 42 coding schools</span>, 
                our platform emphasizes practical problem-solving and collaborative learning.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-primary">50K+</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-secondary">1M+</div>
            <div className="text-sm text-muted-foreground">Problems Solved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-accent">85%</div>
            <div className="text-sm text-muted-foreground">Interview Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-orange-500">4.9★</div>
            <div className="text-sm text-muted-foreground">User Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
}
