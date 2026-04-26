# Quick Start Guide

## Testing Locally

1. **Open the terminal in your browser:**
   - Simply open `index.html` in your browser
   - Or use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (if you have http-server installed)
     npx http-server
     ```
   - Then visit `http://localhost:8000`

2. **Try these commands:**
   ```
   whoami
   help
   ls
   ls projects/
   cat projects/terminal-bio
   ls skills/
   cat skills/languages
   git log
   neofetch
   sudo hire me
   ```

## Customizing Your Terminal

1. **Edit `bio.config.json`** with your information:
   - Update `identity` section with your name, title, location, bio
   - Update `links` with your GitHub, LinkedIn, resume
   - Add your projects to the `projects` array
   - Add your skills to the `skills` object

2. **Replace `resume.pdf`** with your actual resume

3. **Optional: Customize ASCII art**
   - Edit `ascii/portrait.txt` with your own ASCII art
   - Use an ASCII art generator like: https://www.asciiart.eu/image-to-ascii

## Deploying to GitHub Pages

1. **Push your changes:**
   ```bash
   git add .
   git commit -m "Customize terminal bio"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click Settings → Pages
   - Under "Source", select "GitHub Actions"
   - The workflow will automatically deploy your site

3. **Visit your site:**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/terminal-bio/`
   - It may take a few minutes for the first deployment

## Troubleshooting

### Config not loading
- Check browser console for errors (F12)
- Verify `bio.config.json` is valid JSON (use a JSON validator)
- Make sure all required fields are present

### Commands not working
- Check browser console for JavaScript errors
- Verify you're using a modern browser (Chrome 90+, Firefox 88+, Safari 14+)

### GitHub API rate limit
- The GitHub API allows 60 requests/hour without authentication
- Commits are cached in sessionStorage, so refresh the page to clear cache
- For more requests, you can add GitHub authentication (not included in this version)

### Mobile issues
- Make sure you're tapping the input field to bring up the keyboard
- Use the soft keyboard shortcuts (Tab, ↑, ↓, Ctrl+L) for easier navigation

## Next Steps

- Read `CONTRIBUTING.md` to learn how to add custom commands
- Check out the design document `Terminal-bio-Design.md` for architecture details
- Star the repo if you find it useful!
- Share your terminal bio on social media with #TerminalBio

## Need Help?

Open an issue on GitHub with:
- What you're trying to do
- What's happening instead
- Browser and OS information
- Any console errors (F12 → Console tab)
