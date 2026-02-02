'use client';

const TEAM_MEMBERS = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Co-Founder',
    bio: 'Former Staff Engineer at Google. 15+ years in tech, conducted 500+ technical interviews.',
    experience: ['Google', 'Meta', 'Stanford CS'],
    avatar: 'SC',
    gradient: 'from-amber-400 to-yellow-600',
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO & Co-Founder',
    bio: 'Ex-Principal Engineer at Amazon. Built distributed systems serving 100M+ users.',
    experience: ['Amazon', 'Microsoft', 'MIT'],
    avatar: 'MJ',
    gradient: 'from-yellow-500 to-amber-700',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Head of Engineering',
    bio: '12 years building EdTech platforms. Passionate about accessible coding education.',
    experience: ['Coursera', 'Udacity', 'Berkeley'],
    avatar: 'ER',
    gradient: 'from-stone-700 to-stone-900',
  },
  {
    name: 'David Kim',
    role: 'Lead Curriculum Designer',
    bio: 'Author of 3 programming books. Created interview prep content used by 50K+ engineers.',
    experience: ['LeetCode', 'HackerRank', 'CMU'],
    avatar: 'DK',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Priya Patel',
    role: 'Senior Software Engineer',
    bio: 'Full-stack expert specializing in React and Node.js. Open source contributor.',
    experience: ['Netflix', 'Stripe', 'IIT'],
    avatar: 'PP',
    gradient: 'from-neutral-800 to-neutral-950',
  },
  {
    name: 'Alex Thompson',
    role: 'DevOps & Infrastructure',
    bio: 'Cloud architecture specialist. Built scalable platforms handling 1M+ concurrent users.',
    experience: ['AWS', 'Uber', 'Georgia Tech'],
    avatar: 'AT',
    gradient: 'from-yellow-600 to-amber-800',
  },
];

function TeamMemberCard({ member }: { member: typeof TEAM_MEMBERS[0] }) {
  return (
    <div className="game-card p-6 text-center group hover:border-primary/50">
      {/* Avatar */}
      <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        {member.avatar}
      </div>
      
      {/* Name & Role */}
      <h3 className="text-xl font-bold mb-1">{member.name}</h3>
      <p className="text-sm text-primary font-semibold mb-3">{member.role}</p>
      
      {/* Bio */}
      <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
        {member.bio}
      </p>
      
      {/* Experience Tags */}
      <div className="flex flex-wrap gap-2 justify-center">
        {member.experience.map((exp) => (
          <span
            key={exp}
            className="px-2 py-1 text-xs font-medium bg-muted rounded-full text-foreground/60"
          >
            {exp}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TeamSection() {
  return (
    <div className="py-20 bg-muted/20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-primary mb-2">WHO WE ARE</p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Meet Our Team
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Industry veterans from top tech companies, united by a mission to democratize 
            coding interview preparation
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>

        {/* Combined Experience Banner */}
        <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl border border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-black text-primary">75+</div>
              <div className="text-sm text-muted-foreground">Years Combined Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-secondary">2,000+</div>
              <div className="text-sm text-muted-foreground">Interviews Conducted</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-accent">15+</div>
              <div className="text-sm text-muted-foreground">FAANG Companies</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-orange-500">6</div>
              <div className="text-sm text-muted-foreground">Top Universities</div>
            </div>
          </div>
        </div>

        {/* Join Us CTA */}
        <div className="mt-8 text-center">
          <p className="text-foreground/60 mb-4">
            Want to join our team? We&apos;re always looking for passionate engineers.
          </p>
          <a 
            href="mailto:careers@goblincoder.io" 
            className="inline-flex items-center gap-2 text-primary hover:underline font-semibold"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            careers@goblincoder.io
          </a>
        </div>
      </div>
    </div>
  );
}
