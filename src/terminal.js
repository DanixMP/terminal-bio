// Terminal.bio — Main terminal engine

import { loadConfig } from './utils/config-loader.js';
import { route } from './router.js';
import { render } from './renderer.js';

class Terminal {
  constructor() {
    this.config = null;
    this.history = [];
    this.historyIndex = -1;
    this.completableCommands = [];
    this.typewriterSpeed = 5; // milliseconds per character (5ms = very fast, 20ms = slower)
    
    this.outputEl = document.getElementById('terminal-output');
    this.inputEl = document.getElementById('terminal-input');
    this.promptEl = document.getElementById('terminal-prompt');
    this.titleEl = document.getElementById('terminal-title');
    
    this.init();
  }

  async init() {
    try {
      this.config = await loadConfig();
      this.loadSavedTheme();
      this.updatePrompt();
      this.buildCompletableCommands();
      await this.showWelcome();
      this.setupEventListeners();
      this.inputEl.focus();
    } catch (error) {
      await this.printError('Failed to load configuration: ' + error.message);
    }
  }

  updatePrompt() {
    const username = this.config?.identity?.github || 'visitor';
    const prompt = `visitor@${username}.dev:~$`;
    this.promptEl.textContent = prompt;
    this.titleEl.textContent = `visitor@${username}.dev — bash — 80×24`;
  }

  buildCompletableCommands() {
    const base = [
      'whoami', 'ls', 'ls projects/', 'ls skills/', 'cat about.txt', 'cat /etc/passwd',
      'git log', 'git log --oneline', 'ssh contact', 'curl resume.pdf', 'curl parrot.live',
      'open github', 'open linkedin', 'help', 'history', 'clear', 'pwd', 'neofetch',
      'sudo hire me', 'rm -rf /', 'ping google.com', 'sl', 'sln', 'exit', 'man whoami',
      // Secret commands (discoverable via tab completion)
      'konami', 'matrix', 'hack', 'coffee', 'fortune', 'starwars', 'rickroll'
    ];

    // Add dynamic commands from config
    if (this.config?.projects) {
      this.config.projects.forEach(p => {
        base.push(`cat projects/${p.slug}`);
      });
    }

    if (this.config?.skills) {
      Object.keys(this.config.skills).forEach(k => {
        base.push(`cat skills/${k}`);
      });
    }

    if (this.config?.links) {
      Object.keys(this.config.links).forEach(k => {
        if (this.config.links[k]) {
          base.push(`open ${k}`);
        }
      });
    }

    this.completableCommands = base;
  }

  async showWelcome() {
    const isMobile = window.innerWidth <= 768;
    const mobileHint = isMobile ? '\nTap the input field to start typing.\n' : '';
    
    const welcome = [
      { text: `Welcome to ${this.config.identity.name}'s terminal.`, color: 'green' },
      { text: `Type 'help' to see available commands.${mobileHint}`, color: 'dim' },
      { text: '' }
    ];
    
    await this.print(welcome);
  }

  setupEventListeners() {
    // Enter key
    this.inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.handleCommand();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.navigateHistory('up');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.navigateHistory('down');
      } else if (e.key === 'Tab') {
        e.preventDefault();
        this.handleTabCompletion();
      } else if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault();
        this.clearScreen();
      } else if (e.key === 'c' && e.ctrlKey) {
        e.preventDefault();
        this.handleCtrlC();
      }
    });

    // Mobile shortcuts
    document.querySelectorAll('.shortcut-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'tab') this.handleTabCompletion();
        else if (action === 'up') this.navigateHistory('up');
        else if (action === 'down') this.navigateHistory('down');
        else if (action === 'clear') this.clearScreen();
      });
    });

    // Titlebar buttons
    document.getElementById('close-btn').addEventListener('click', () => {
      this.powerOff();
    });

    document.getElementById('minimize-btn').addEventListener('click', () => {
      this.minimizeTerminal();
    });

    document.getElementById('theme-btn').addEventListener('click', () => {
      this.showThemeSelector();
    });

    document.getElementById('power-on-btn').addEventListener('click', () => {
      this.powerOn();
    });

    // Keep input focused
    this.outputEl.addEventListener('click', () => {
      this.inputEl.focus();
    });
  }

  async handleCommand() {
    const input = this.inputEl.value.trim();
    
    if (!input) {
      await this.print([{ text: '' }], false);
      return;
    }

    // Echo command (no typewriter for echo)
    await this.print([{ 
      text: `${this.promptEl.textContent} ${input}`, 
      color: 'white' 
    }], false);

    // Add to history
    this.history.push(input);
    this.historyIndex = this.history.length;

    // Clear input
    this.inputEl.value = '';

    // Route command
    try {
      const result = await route(input, this.config);
      
      if (result === 'CLEAR') {
        this.clearScreen();
      } else if (result === 'HISTORY') {
        await this.showHistory();
      } else {
        await this.print(result);
      }
    } catch (error) {
      await this.printError('Command execution failed: ' + error.message);
    }

    this.scrollToBottom();
  }

  navigateHistory(direction) {
    if (this.history.length === 0) return;

    if (direction === 'up') {
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.inputEl.value = this.history[this.historyIndex];
      }
    } else if (direction === 'down') {
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex++;
        this.inputEl.value = this.history[this.historyIndex];
      } else {
        this.historyIndex = this.history.length;
        this.inputEl.value = '';
      }
    }
  }

  async handleTabCompletion() {
    const input = this.inputEl.value;
    if (!input) return;

    const matches = this.completableCommands.filter(cmd => 
      cmd.startsWith(input)
    );

    if (matches.length === 1) {
      // Single match: autocomplete
      this.inputEl.value = matches[0];
    } else if (matches.length > 1) {
      // Multiple matches: show options (no typewriter for tab completion)
      await this.print([{ text: matches.join('  '), color: 'dim' }], false);
      this.scrollToBottom();
    }
    // No match: do nothing
  }

  async handleCtrlC() {
    await this.print([{ text: '^C', color: 'dim' }], false);
    this.inputEl.value = '';
  }

  clearScreen() {
    this.outputEl.innerHTML = '';
  }

  async showHistory() {
    if (this.history.length === 0) {
      await this.print([{ text: 'No commands in history.', color: 'dim' }]);
      return;
    }

    const lines = this.history.map((cmd, i) => ({
      text: `  ${i + 1}  ${cmd}`,
      color: 'white'
    }));

    await this.print(lines);
  }

  async print(lines, useTypewriter = true) {
    if (!useTypewriter) {
      const html = render(lines);
      this.outputEl.innerHTML += html;
      this.scrollToBottom();
      return;
    }

    // Typewriter effect
    for (const line of lines) {
      await this.printLineWithTypewriter(line);
    }
    this.scrollToBottom();
  }

  async printLineWithTypewriter(line) {
    const lineDiv = document.createElement('div');
    lineDiv.className = 'terminal-output-line';
    
    const span = document.createElement('span');
    const color = (typeof line === 'string') ? 'white' : (line.color || 'white');
    span.setAttribute('data-color', color);
    
    lineDiv.appendChild(span);
    this.outputEl.appendChild(lineDiv);

    const text = (typeof line === 'string') ? line : (line.text || '');
    
    // If line is empty, just show it immediately
    if (!text) {
      return;
    }

    // For very long lines (like ASCII art), print in chunks for better performance
    const chunkSize = text.length > 100 ? 3 : 1;
    
    // Type out character by character (or in small chunks)
    for (let i = 0; i < text.length; i += chunkSize) {
      const chunk = text.slice(i, i + chunkSize);
      span.textContent += chunk;
      this.scrollToBottom();
      
      // Fast typing speed (configurable)
      await new Promise(resolve => setTimeout(resolve, this.typewriterSpeed));
    }
  }

  async printError(message) {
    await this.print([{ text: message, color: 'red' }]);
  }

  scrollToBottom() {
    const body = document.querySelector('.terminal-body');
    body.scrollTop = body.scrollHeight;
  }

  // Titlebar button functions
  async powerOff() {
    await this.print([
      { text: 'System is shutting down...', color: 'yellow' },
      { text: 'Goodbye! 👋', color: 'dim' }
    ]);

    setTimeout(() => {
      document.getElementById('power-off-overlay').classList.add('show');
    }, 1000);
  }

  async powerOn() {
    document.getElementById('power-off-overlay').classList.remove('show');
    
    // Clear terminal and show boot sequence
    this.clearScreen();
    
    const bootMessages = [
      { text: '⚡ Booting Terminal.bio...', color: 'green' },
      { text: 'Loading personality matrix... ✓', color: 'white' },
      { text: 'Initializing humor protocols... ✓', color: 'white' },
      { text: 'Connecting to GitHub... ✓', color: 'white' },
      { text: 'Calibrating easter eggs... ✓', color: 'white' },
      { text: 'Ready! Welcome back! 🚀', color: 'green' },
      { text: '', color: 'white' }
    ];

    for (const msg of bootMessages) {
      await this.print([msg]);
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    await this.showWelcome();
  }

  minimizeTerminal() {
    const terminalWindow = document.getElementById('terminal-window');
    const popup = document.getElementById('minimize-popup');
    
    terminalWindow.classList.add('minimized');
    popup.classList.add('show');

    // Auto-restore after 3 seconds
    setTimeout(() => {
      this.restoreTerminal();
    }, 3000);
  }

  restoreTerminal() {
    const terminalWindow = document.getElementById('terminal-window');
    const popup = document.getElementById('minimize-popup');
    
    terminalWindow.classList.remove('minimized');
    popup.classList.remove('show');
    
    this.inputEl.focus();
  }

  showThemeSelector() {
    document.getElementById('theme-selector').classList.add('show');
  }

  closeThemeSelector() {
    document.getElementById('theme-selector').classList.remove('show');
  }

  async setTheme(theme) {
    const terminalWindow = document.getElementById('terminal-window');
    
    // Remove existing theme classes
    terminalWindow.classList.remove('theme-matrix', 'theme-cyberpunk', 'theme-retro');
    
    // Add new theme class
    if (theme !== 'default') {
      terminalWindow.classList.add(`theme-${theme}`);
    }

    // Save theme preference
    localStorage.setItem('terminal-theme', theme);

    // Close selector
    this.closeThemeSelector();

    // Show theme change message
    await this.print([
      { text: `Theme changed to: ${theme}`, color: 'green' },
      { text: 'Enjoy your new look! ✨', color: 'dim' }
    ]);
  }

  loadSavedTheme() {
    const savedTheme = localStorage.getItem('terminal-theme');
    if (savedTheme && savedTheme !== 'default') {
      const terminalWindow = document.getElementById('terminal-window');
      terminalWindow.classList.add(`theme-${savedTheme}`);
    }
  }
}

// Initialize terminal when DOM is ready
let terminalInstance;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    terminalInstance = new Terminal();
  });
} else {
  terminalInstance = new Terminal();
}

// Global functions for HTML buttons
window.restoreTerminal = function() {
  if (terminalInstance) {
    terminalInstance.restoreTerminal();
  }
};

window.setTheme = function(theme) {
  if (terminalInstance) {
    terminalInstance.setTheme(theme);
  }
};

window.closeThemeSelector = function() {
  if (terminalInstance) {
    terminalInstance.closeThemeSelector();
  }
};
