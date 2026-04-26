// Terminal.bio — Core commands

export function whoami(config) {
  return [
    { text: config.identity.name, color: 'green' },
    { text: config.identity.title, color: 'white' },
    { text: config.identity.location, color: 'dim' },
    { text: '', color: 'white' },
    { text: config.identity.bio, color: 'white' }
  ];
}

export function ls(path, config) {
  if (!path || path === '/') {
    return [
      { text: 'projects/', color: 'blue' },
      { text: 'skills/', color: 'blue' },
      { text: 'about.txt', color: 'white' },
      { text: 'resume.pdf', color: 'white' }
    ];
  }

  if (path === 'projects/' || path === 'projects') {
    if (!config.projects || config.projects.length === 0) {
      return [{ text: 'No projects found.', color: 'dim' }];
    }

    const lines = [];
    config.projects.forEach(project => {
      const statusBadge = getStatusBadge(project.status);
      const line = `${project.name.padEnd(30)} ${statusBadge}  ${project.short}`;
      lines.push({ text: line, color: 'white' });
    });

    return lines;
  }

  if (path === 'skills/' || path === 'skills') {
    if (!config.skills) {
      return [{ text: 'No skills found.', color: 'dim' }];
    }

    return Object.keys(config.skills).map(category => ({
      text: `${category}/`,
      color: 'blue'
    }));
  }

  return [{ text: `ls: cannot access '${path}': No such file or directory`, color: 'red' }];
}

export function cat(path, config) {
  if (path === 'about.txt') {
    return [{ text: config.identity.bio, color: 'white' }];
  }

  if (path === '/etc/passwd') {
    const username = config.identity.github || 'visitor';
    return [
      { text: 'root:x:0:0:root:/root:/bin/bash', color: 'white' },
      { text: 'daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin', color: 'white' },
      { text: 'bin:x:2:2:bin:/bin:/usr/sbin/nologin', color: 'white' },
      { text: `${username}:x:1000:1000:${config.identity.name}:/home/${username}:/bin/bash`, color: 'green' },
      { text: 'nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin', color: 'white' }
    ];
  }

  // Check for projects
  const projectMatch = path.match(/^projects\/(.+)$/);
  if (projectMatch) {
    const slug = projectMatch[1];
    const project = config.projects?.find(p => p.slug === slug);
    
    if (!project) {
      return [{ text: `cat: projects/${slug}: No such file or directory`, color: 'red' }];
    }

    return [
      { text: project.name, color: 'blue' },
      { text: '', color: 'white' },
      { text: project.description, color: 'white' },
      { text: '', color: 'white' },
      { text: 'Tech Stack:', color: 'yellow' },
      ...project.tech.map(t => ({ text: `  • ${t}`, color: 'white' })),
      { text: '', color: 'white' },
      { text: `Repository: ${project.url}`, color: 'blue' },
      { text: `Status: ${project.status}`, color: getStatusColor(project.status) }
    ];
  }

  // Check for skills
  const skillMatch = path.match(/^skills\/(.+)$/);
  if (skillMatch) {
    const category = skillMatch[1];
    const skills = config.skills?.[category];
    
    if (!skills) {
      return [{ text: `cat: skills/${category}: No such file or directory`, color: 'red' }];
    }

    return [
      { text: `${category}:`, color: 'yellow' },
      ...skills.map(skill => ({ text: `  • ${skill}`, color: 'white' }))
    ];
  }

  return [{ text: `cat: ${path}: No such file or directory`, color: 'red' }];
}

export function pwd() {
  return [{ text: '/home/visitor', color: 'white' }];
}

export function help() {
  const commands = [
    { section: 'NAVIGATION & INFO', color: 'yellow' },
    ['whoami', 'Display user information', 'green'],
    ['ls [path]', 'List directory contents', 'green'],
    ['cat <file>', 'Display file contents', 'green'],
    ['pwd', 'Print working directory', 'green'],
    ['clear', 'Clear the terminal screen', 'green'],
    ['history', 'Show command history', 'green'],
    ['help', 'Show this help message', 'green'],
    { section: '', color: 'white' },
    
    { section: 'GIT & GITHUB', color: 'yellow' },
    ['git log', 'Show recent commits from GitHub', 'blue'],
    ['git log --oneline', 'Show commits in compact format', 'blue'],
    ['git log --repo <name>', 'Show commits for specific repo', 'blue'],
    { section: '', color: 'white' },
    
    { section: 'CONTACT & FILES', color: 'yellow' },
    ['ssh contact', 'Display contact information', 'purple'],
    ['curl resume.pdf', 'Download resume', 'purple'],
    ['open <target>', 'Open link (github, linkedin, etc.)', 'purple'],
    { section: '', color: 'white' },
    
    { section: 'FUN STUFF', color: 'yellow' },
    ['neofetch', 'Display system information', 'dim'],
    ['sudo hire me', 'Send a hiring inquiry', 'dim'],
    ['man <command>', 'Show manual page', 'dim'],
    ['ping <host>', 'Ping a host', 'dim'],
    ['sl', 'Steam locomotive easter egg', 'dim'],
    ['exit', 'Try to exit (you can\'t)', 'dim']
  ];

  const result = [];
  
  for (const item of commands) {
    if (item.section !== undefined) {
      // Section header
      if (item.section) {
        result.push({ text: item.section, color: item.color });
      } else {
        result.push({ text: '', color: 'white' });
      }
    } else {
      // Command entry
      const [cmd, desc, color] = item;
      const paddedCmd = cmd.padEnd(28);
      result.push({ text: `  ${paddedCmd}${desc}`, color: color || 'white' });
    }
  }

  return result;
}

export function clear() {
  return 'CLEAR';
}

export function history() {
  return 'HISTORY';
}

// Helper functions
function getStatusBadge(status) {
  const badges = {
    active: '[active]',
    wip: '[wip]',
    archived: '[archived]'
  };
  return badges[status] || '[unknown]';
}

function getStatusColor(status) {
  const colors = {
    active: 'green',
    wip: 'yellow',
    archived: 'dim'
  };
  return colors[status] || 'white';
}
