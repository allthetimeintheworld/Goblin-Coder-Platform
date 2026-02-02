import { NextResponse } from 'next/server';

/**
 * Returns which OAuth providers are configured
 * This allows the UI to hide buttons for unconfigured providers
 */
export async function GET() {
  const providers = {
    github: !!(process.env.GITHUB_ID && process.env.GITHUB_SECRET && 
               process.env.GITHUB_ID !== 'your-github-client-id-here'),
    google: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET &&
               process.env.GOOGLE_CLIENT_ID !== 'your-google-client-id'),
    gitlab: !!(process.env.GITLAB_CLIENT_ID && process.env.GITLAB_CLIENT_SECRET &&
               process.env.GITLAB_CLIENT_ID !== 'your-gitlab-client-id'),
    credentials: true, // Always available
  };

  return NextResponse.json(providers);
}
