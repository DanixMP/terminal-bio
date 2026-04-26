# Secret Commands 🤫

This terminal has hidden easter eggs that aren't listed in the `help` command. Discover them yourself, or peek below...

## Hidden Commands

### `sln`
A secret variation of `sl` (steam locomotive). Instead of a train, you'll find something more... romantic. 🌹

**How to discover it:**
- Type `sl` and press Tab twice - you'll see `sln` in the autocomplete suggestions
- Or just type `sln` directly if you know the secret

**What it does:**
Draws a beautiful ASCII rose in red with a poetic quote from Shakespeare.

### `konami`
The legendary cheat code from gaming history! 🎮

**What it does:**
Shows the classic Konami code sequence and unlocks "30 lives" with ASCII art.

### `matrix`
Enter the Matrix... 🔴💊

**What it does:**
Displays Matrix-style binary code and references with green text effects.

### `hack`
Fake hacking sequence for fun! 💻

**What it does:**
Simulates a "hacking" sequence with progress indicators (completely harmless and fake).

### `coffee`
Every developer's fuel! ☕

**What it does:**
Shows ASCII coffee art with a developer-friendly message.

### `fortune`
Random programming wisdom! 🔮

**What it does:**
Displays random programming-related fortune cookie messages (different each time).

### `starwars`
A long time ago in a galaxy far, far away... ⭐

**What it does:**
Shows Star Wars ASCII art with the classic opening and a developer blessing.

### `rickroll`
You know what this is... 🕺

**What it does:**
The classic internet prank with Rick Astley lyrics in colorful text.

**The quote:**
> "A rose by any other name would smell as sweet."
> — William Shakespeare

---

## Why Secret Commands?

Secret commands make exploring the terminal more fun and rewarding. They're:
- **Discoverable** through tab completion
- **Not documented** in the help menu
- **Shareable** - users can tell friends about hidden features
- **Memorable** - finding secrets creates a connection with the project

## Adding Your Own Secrets

Want to add more secret commands? Here's how:

1. **Create the command** in `src/commands/easter.js`:
```javascript
export function mySecret() {
  return [
    { text: 'You found the secret!', color: 'purple' },
    { text: 'Here\'s your reward...', color: 'dim' }
  ];
}
```

2. **Add to router** in `src/router.js`:
```javascript
if (cmd === 'mysecret') {
  return easter.mySecret();
}
```

3. **Add to tab completion** in `src/terminal.js`:
```javascript
const base = [
  // ... other commands
  'mysecret',  // Add here for discoverability
];
```

4. **DON'T add to help** - Keep it secret!

## Ideas for Future Secret Commands

- `tetris` - ASCII Tetris game
- `snake` - Classic snake game in terminal
- `pong` - Simple Pong game
- `weather` - Fake weather report
- `time` - Fancy ASCII clock
- `calendar` - ASCII calendar display
- `joke` - Random programming jokes

---

**Remember:** The best secrets are the ones that are fun to discover and share!
