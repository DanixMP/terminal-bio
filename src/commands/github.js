// Terminal.bio — GitHub commands

import { cache } from '../utils/cache.js';

const GITHUB_API = 'https://api.github.com';

export async function gitLog(config, args = []) {
  const username = config.identity.github;
  
  // Parse arguments
  const isOneline = args.includes('--oneline');
  const repoIndex = args.indexOf('--repo');
  const repoFilter = repoIndex !== -1 && args[repoIndex + 1] ? args[repoIndex + 1] : null;

  const cacheKey = `gh:${username}:${repoFilter || 'all'}:${isOneline}`;
  
  // Check cache
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  try {
    let commits = [];

    if (repoFilter) {
      // Fetch commits for specific repo
      const res = await fetch(`${GITHUB_API}/repos/${username}/${repoFilter}/commits?per_page=10`);
      
      if (!res.ok) {
        if (res.status === 404) {
          return [{ text: `fatal: repository '${repoFilter}' not found`, color: 'red' }];
        }
        throw new Error(`GitHub API error: ${res.status}`);
      }
      
      const data = await res.json();
      commits = data.map(c => formatCommit(c, repoFilter));
    } else {
      // Fetch commits from multiple repos
      const reposRes = await fetch(`${GITHUB_API}/users/${username}/repos?per_page=10&sort=pushed`);
      
      if (!reposRes.ok) {
        throw new Error(`GitHub API error: ${reposRes.status}`);
      }
      
      const repos = await reposRes.json();
      
      const allCommits = await Promise.all(
        repos.slice(0, 6).map(r =>
          fetch(`${GITHUB_API}/repos/${username}/${r.name}/commits?per_page=3`)
            .then(res => res.ok ? res.json() : [])
            .then(cs => cs.map(c => formatCommit(c, r.name)))
            .catch(() => [])
        )
      );
      
      commits = allCommits
        .flat()
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 10);
    }

    // Format output
    const output = commits.map(commit => {
      if (isOneline) {
        return {
          text: `${commit.hash} (${commit.repo}) ${commit.message}`,
          color: 'white'
        };
      } else {
        return {
          text: `${commit.hash}  (${commit.repo})  ${commit.message}  ${formatRelativeTime(commit.date)}`,
          color: 'white'
        };
      }
    });

    // Cache the result
    cache.set(cacheKey, output);
    
    return output;
  } catch (error) {
    return [
      { text: `Error fetching commits: ${error.message}`, color: 'red' },
      { text: 'GitHub API may be rate limited. Try again later.', color: 'dim' }
    ];
  }
}

function formatCommit(commit, repo) {
  return {
    hash: commit.sha.slice(0, 7),
    repo,
    message: commit.commit.message.split('\n')[0].slice(0, 72),
    date: commit.commit.author.date,
    author: commit.commit.author.name
  };
}

function formatRelativeTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffSecs < 60) return `${diffSecs} seconds ago`;
  if (diffMins < 60) return `${diffMins} minutes ago`;
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffWeeks < 4) return `${diffWeeks} weeks ago`;
  if (diffMonths < 12) return `${diffMonths} months ago`;
  return `${diffYears} years ago`;
}

export function openLink(target, config) {
  const links = config.links;
  
  if (!links[target]) {
    return [{ text: `open: ${target}: no such resource`, color: 'red' }];
  }

  const url = links[target];
  
  if (!url) {
    return [{ text: `open: ${target}: link not configured`, color: 'yellow' }];
  }

  window.open(url, '_blank');
  
  return [{ text: `Opening ${target}...`, color: 'green' }];
}
