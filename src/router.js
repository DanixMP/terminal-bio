// Terminal.bio — Command router

import * as core from './commands/core.js';
import * as github from './commands/github.js';
import * as files from './commands/files.js';
import * as easter from './commands/easter.js';

export async function route(input, config) {
  const trimmed = input.trim();
  const parts = trimmed.split(/\s+/);
  const cmd = parts[0];
  const args = parts.slice(1);

  // Core commands
  if (cmd === 'whoami') {
    return core.whoami(config);
  }

  if (cmd === 'ls') {
    return core.ls(args[0], config);
  }

  if (cmd === 'cat') {
    if (!args[0]) {
      return [{ text: 'cat: missing file operand', color: 'red' }];
    }
    return core.cat(args[0], config);
  }

  if (cmd === 'pwd') {
    return core.pwd();
  }

  if (cmd === 'help') {
    return core.help();
  }

  if (cmd === 'clear') {
    return core.clear();
  }

  if (cmd === 'history') {
    return core.history();
  }

  // Git commands
  if (cmd === 'git') {
    if (args[0] === 'log') {
      return await github.gitLog(config, args.slice(1));
    }
    return [{ text: `git: '${args[0]}' is not a git command. Try 'git log'.`, color: 'red' }];
  }

  // File/contact commands
  if (cmd === 'ssh') {
    if (args[0] === 'contact') {
      return files.sshContact(config);
    }
    return [{ text: `ssh: ${args[0]}: unknown target`, color: 'red' }];
  }

  if (cmd === 'curl') {
    if (args[0] === 'resume.pdf') {
      return files.curlResume(config);
    }
    if (args[0] === 'parrot.live') {
      return files.curlParrot();
    }
    return [{ text: `curl: ${args[0]}: unknown resource`, color: 'red' }];
  }

  if (cmd === 'open') {
    if (!args[0]) {
      return [{ text: 'open: missing target', color: 'red' }];
    }
    return github.openLink(args[0], config);
  }

  // Easter eggs
  if (cmd === 'neofetch') {
    return await easter.neofetch(config);
  }

  if (cmd === 'sudo') {
    if (args.join(' ') === 'hire me') {
      return await easter.sudoHireMe(config);
    }
    return [{ text: `sudo: ${args.join(' ')}: command not found`, color: 'red' }];
  }

  if (cmd === 'rm' && args[0] === '-rf' && args[1] === '/') {
    return easter.rmRf();
  }

  if (cmd === 'ping') {
    const host = args[0] || 'google.com';
    return easter.ping(host);
  }

  if (cmd === 'sl') {
    return easter.sl();
  }

  if (cmd === 'sln') {
    return await easter.sln();
  }

  if (cmd === 'man') {
    if (args[0] === 'whoami') {
      return easter.manWhoami();
    }
    return [{ text: `man: no manual entry for ${args[0]}`, color: 'red' }];
  }

  if (cmd === 'exit') {
    return easter.exit();
  }

  // Secret commands (not in help)
  if (cmd === 'konami') {
    return easter.konami();
  }

  if (cmd === 'matrix') {
    return easter.matrix();
  }

  if (cmd === 'hack') {
    return await easter.hack();
  }

  if (cmd === 'coffee') {
    return easter.coffee();
  }

  if (cmd === 'fortune') {
    return easter.fortune();
  }

  if (cmd === 'starwars') {
    return easter.starwars();
  }

  if (cmd === 'rickroll') {
    return easter.rickroll();
  }

  // Unknown command
  return [
    { text: `bash: ${cmd}: command not found`, color: 'red' },
    { text: 'Type help for available commands.', color: 'dim' }
  ];
}
