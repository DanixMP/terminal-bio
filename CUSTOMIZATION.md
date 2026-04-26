# Customization Guide

## Titlebar Button Functions

The Mac-style titlebar buttons are fully functional:

### Red Button (Power Off/On)
- Powers off terminal with shutdown sequence
- Shows sleep overlay with power-on button  
- Boot sequence with fun messages on restart
- Customize boot messages in `src/terminal.js` `powerOn()` method

### Yellow Button (Minimize)
- Minimizes terminal with popup message
- Auto-restores after 3 seconds
- Customize popup message in HTML or `minimizeTerminal()` method

### Green Button (Theme Switcher)
- Cycles through 4 built-in themes
- Saves preference to localStorage
- Instant theme switching
- Add custom themes by editing CSS theme classes

## Built-in Themes

### Default Theme
Classic terminal colors with green prompts and balanced contrast.

### Matrix Theme  
```css
.terminal-window.theme-matrix {
  --c-green:  #00ff00;  /* Bright matrix green */
  --c-white:  #00ff00;  /* All text in green */
  --c-bg:     #000000;  /* Pure black background */
}
```

### Cyberpunk Theme
```css
.terminal-window.theme-cyberpunk {
  --c-green:  #ff0080;  /* Hot pink */
  --c-blue:   #00ffff;  /* Cyan */
  --c-white:  #ff0080;  /* Pink text */
  --c-bg:     #0a0a0a;  /* Near black */
}
```

### Retro Theme
```css
.terminal-window.theme-retro {
  --c-green:  #00aa00;  /* Muted green */
  --c-white:  #aaaaaa;  /* Gray text */
  --c-bg:     #000000;  /* Black background */
}
```

## Adding Custom Themes

1. **Add CSS theme class** in `style.css`:
```css
.terminal-window.theme-myname {
  --c-green:  #your-color;
  --c-yellow: #your-color;
  --c-red:    #your-color;
  --c-blue:   #your-color;
  --c-purple: #your-color;
  --c-dim:    #your-color;
  --c-white:  #your-color;
  --c-prompt: #your-color;
  --c-bg:     #your-bg;
  --c-window-bg: #your-window-bg;
}
```

2. **Add theme button** in `index.html`:
```html
<button class="theme-button" onclick="setTheme('myname')">My Theme</button>
```

3. **Update theme logic** in `src/terminal.js` `setTheme()` method to handle your new theme.

## Typewriter Effect Speed

The terminal uses a typewriter effect where text appears character by character. You can adjust the speed in `src/terminal.js`:

```javascript
class Terminal {
  constructor() {
    // ...
    this.typewriterSpeed = 5; // milliseconds per character
    // ...
  }
}
```

**Speed recommendations:**
- `3` - Very fast (snappy, barely noticeable)
- `5` - Fast (default, nice balance)
- `10` - Medium (classic typewriter feel)
- `20` - Slow (dramatic effect)
- `0` - Instant (disables typewriter effect)

## Disabling Typewriter Effect

To disable the typewriter effect entirely, set the speed to `0`:

```javascript
this.typewriterSpeed = 0;
```

Or modify the `print` method to always use `useTypewriter = false`.

## Color Customization

### Terminal Colors

Edit the color palette in `style.css`:

```css
:root {
  --c-green:  #97C459;  /* Success messages, active status */
  --c-yellow: #EF9F27;  /* Warnings, section headers */
  --c-red:    #F09595;  /* Errors */
  --c-blue:   #85B7EB;  /* Links, directories */
  --c-purple: #AFA9EC;  /* Special commands */
  --c-dim:    #555555;  /* Secondary text */
  --c-white:  #e8e8e8;  /* Primary text */
  --c-prompt: #5DCAA5;  /* Command prompt */
  --c-bg:     #0f0f0f;  /* Background */
}
```

### Help Command Colors

The help command uses color-coded sections. Edit in `src/commands/core.js`:

```javascript
export function help() {
  const commands = [
    { section: 'NAVIGATION & INFO', color: 'yellow' },  // Section header
    ['whoami', 'Display user information', 'green'],    // Command with color
    // ...
  ];
}
```

**Available colors:**
- `green` - Navigation/core commands
- `blue` - Git/GitHub commands
- `purple` - Contact/file commands
- `dim` - Easter eggs/fun commands
- `yellow` - Section headers
- `red` - Errors
- `white` - Default

## Font Customization

Change the terminal font in `style.css`:

```css
body {
  font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
  font-size: 13px;  /* Desktop */
}

@media (max-width: 768px) {
  body {
    font-size: 12px;  /* Mobile */
  }
}
```

**Popular monospace fonts:**
- JetBrains Mono (default)
- Fira Code
- Cascadia Code
- Source Code Pro
- IBM Plex Mono
- Inconsolata

## Terminal Window Size

Adjust the terminal dimensions in `style.css`:

```css
.terminal-window {
  max-width: 900px;  /* Width */
  height: 600px;     /* Height */
}
```

## Titlebar Customization

Change the titlebar button colors in `style.css`:

```css
:root {
  --c-btn-close: #ff5f56;      /* Red button */
  --c-btn-minimize: #ffbd2e;   /* Yellow button */
  --c-btn-maximize: #27c93f;   /* Green button */
}
```

Or change the titlebar text in `src/terminal.js`:

```javascript
updatePrompt() {
  // ...
  this.titleEl.textContent = `visitor@${username}.dev — bash — 80×24`;
}
```

## Welcome Message

Customize the welcome message in `src/terminal.js`:

```javascript
async showWelcome() {
  const welcome = [
    { text: `Welcome to ${this.config.identity.name}'s terminal.`, color: 'green' },
    { text: `Type 'help' to see available commands.`, color: 'dim' },
    { text: '' }
  ];
  
  await this.print(welcome);
}
```

## Adding Custom Commands

See `CONTRIBUTING.md` for detailed instructions on adding new commands.

Quick example:

1. **Add command function** in `src/commands/core.js`:
```javascript
export function mycommand(config) {
  return [
    { text: 'Hello from my command!', color: 'green' },
    { text: 'This is line 2', color: 'white' }
  ];
}
```

2. **Add to router** in `src/router.js`:
```javascript
if (cmd === 'mycommand') {
  return core.mycommand(config);
}
```

3. **Add to tab completion** in `src/terminal.js`:
```javascript
const base = [
  // ... existing commands
  'mycommand',
];
```

4. **Add to help** in `src/commands/core.js`:
```javascript
['mycommand', 'Description of my command', 'green'],
```

## ASCII Art Customization

Replace the neofetch ASCII art in `ascii/portrait.txt` with your own:

```
    ╭─────────────────╮
    │   Your ASCII    │
    │   Art Here      │
    ╰─────────────────╯
```

**ASCII art generators:**
- https://www.asciiart.eu/image-to-ascii
- https://ascii-generator.site/
- https://www.text-image.com/convert/ascii.html

## Mobile Keyboard Shortcuts

Customize the mobile shortcuts in `index.html`:

```html
<button class="shortcut-btn" data-action="tab">Tab</button>
<button class="shortcut-btn" data-action="up">↑</button>
<button class="shortcut-btn" data-action="down">↓</button>
<button class="shortcut-btn" data-action="clear">Ctrl+L</button>
```

Add more shortcuts by:
1. Adding a button in HTML
2. Handling the action in `src/terminal.js` `setupEventListeners()`

## Performance Tuning

### Typewriter Performance

For very long outputs, the typewriter automatically uses chunking:

```javascript
// In printLineWithTypewriter()
const chunkSize = text.length > 100 ? 3 : 1;  // Print 3 chars at a time for long lines
```

Adjust the threshold and chunk size for your needs.

### Disable Typewriter for Specific Commands

In the command handler, use the second parameter:

```javascript
await this.print(result, false);  // No typewriter
await this.print(result, true);   // With typewriter (default)
```

## Advanced: Custom Color Schemes

Create a dark/light theme toggle by adding CSS classes:

```css
.terminal-window.light-theme {
  --c-bg: #ffffff;
  --c-white: #000000;
  /* ... other colors */
}
```

Then toggle with JavaScript:
```javascript
document.querySelector('.terminal-window').classList.toggle('light-theme');
```

---

For more customization ideas, check out the source code in `src/` - it's well-commented and easy to modify!
