# Contributing to Terminal.bio

Thanks for your interest in contributing! This project is designed to be simple and forkable, but improvements are always welcome.

## Adding New Commands

To add a new command:

1. **Choose the right file** in `src/commands/`:
   - `core.js` — Basic filesystem commands (ls, cat, pwd, etc.)
   - `github.js` — GitHub API integration commands
   - `files.js` — File/contact commands (ssh, curl, open)
   - `easter.js` — Easter egg commands (neofetch, sudo hire me, etc.)

2. **Write your command function**:
   ```javascript
   export function myCommand(config, args) {
     // Return an array of OutputLine objects
     return [
       { text: 'Hello from my command!', color: 'green' },
       { text: 'This is a second line', color: 'white' }
     ];
   }
   ```

3. **Add it to the router** in `src/router.js`:
   ```javascript
   if (cmd === 'mycommand') {
     return myModule.myCommand(config, args);
   }
   ```

4. **Add tab completion** in `src/terminal.js`:
   ```javascript
   const base = [
     // ... existing commands
     'mycommand',
   ];
   ```

5. **Update the help text** in `src/commands/core.js`:
   ```javascript
   const commands = [
     // ... existing commands
     ['mycommand', 'Description of my command'],
   ];
   ```

## OutputLine Format

Commands return an array of `OutputLine` objects:

```javascript
{
  text: string,           // The text to display
  color?: string          // Optional: 'green', 'yellow', 'red', 'blue', 'purple', 'dim', 'white'
}
```

## Special Return Values

- `'CLEAR'` — Clears the terminal screen
- `'HISTORY'` — Shows command history

## Code Style

- Use ES modules (`import`/`export`)
- No external dependencies
- Keep functions pure when possible
- Use async/await for API calls
- Cache API responses in sessionStorage

## Testing

1. Open `index.html` in a browser
2. Test your command manually
3. Check browser console for errors
4. Test on mobile viewport (DevTools)

## Pull Request Guidelines

- Keep PRs focused on a single feature or fix
- Update README.md if adding user-facing commands
- Test in at least two browsers
- No build tools or dependencies

## Questions?

Open an issue and let's discuss!
