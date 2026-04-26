# 💻 Terminal.bio

<div align="center">

![Terminal.bio Logo](https://img.shields.io/badge/Terminal-bio-00ff00?style=for-the-badge&logo=terminal&logoColor=white)

**A personal portfolio website that presents entirely as a Unix terminal with typewriter effects**

[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-222222?style=flat&logo=github&logoColor=white)](https://github.com/DanixMP/terminal-bio)
[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/Made%20with-Vanilla%20JS-f7df1e?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![No Build](https://img.shields.io/badge/Build%20Step-None-green?style=flat)](https://github.com/DanixMP/terminal-bio)

![Demo GIF Placeholder](assets/demo.gif)

*No hero sections, no nav bars, no scroll animations. Just pure terminal experience.*

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🚀 **Core Experience**
- 🖨️ **Typewriter Effect** - Smooth character-by-character printing
- 🎨 **Multiple Themes** - Default, Matrix, Cyberpunk, Retro
- 📱 **Mobile Friendly** - Responsive design with touch controls
- ⚡ **Zero Dependencies** - Pure vanilla JavaScript, no build step
- 🔄 **Real GitHub Data** - Live commits via GitHub API

</td>
<td width="50%">

### 🎮 **Interactive Features**
- 🔴🟡🟢 **Mac-style Titlebar** - Functional power, minimize, theme buttons
- ⌨️ **Tab Completion** - Smart command autocomplete
- 📚 **Command History** - Arrow up/down navigation
- 🤫 **Secret Commands** - Hidden easter eggs to discover
- 🎯 **Keyboard Shortcuts** - Ctrl+L, Ctrl+C, and more

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Fork & Deploy in 5 Minutes

```bash
# 1. Fork this repository (click Fork button above)

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/terminal-bio.git
cd terminal-bio

# 3. Edit your information
nano bio.config.json

# 4. Push changes
git add bio.config.json
git commit -m "✨ Customize my terminal bio"
git push origin main

# 5. Enable GitHub Pages
# Go to Settings → Pages → Source: GitHub Actions
```

**🎉 Your terminal portfolio is now live at:** `https://YOUR_USERNAME.github.io/terminal-bio/`

---

## 🎨 Interactive Titlebar

The Mac-style titlebar buttons are fully functional:

<div align="center">

| Button | Function | Description |
|:------:|:--------:|:------------|
| 🔴 | **Power** | Shutdown with sleep screen & boot sequence |
| 🟡 | **Minimize** | Minimize with "I'm still here!" popup |
| 🟢 | **Themes** | Switch between 4 beautiful themes |

</div>

### 🎭 Available Themes

<table>
<tr>
<td align="center" width="25%">
<img src="https://img.shields.io/badge/Default-Classic-97C459?style=for-the-badge" alt="Default Theme"/><br/>
<strong>Default</strong><br/>
Classic terminal colors
</td>
<td align="center" width="25%">
<img src="https://img.shields.io/badge/Matrix-Hacker-00ff00?style=for-the-badge" alt="Matrix Theme"/><br/>
<strong>Matrix</strong><br/>
Green-on-black hacker style
</td>
<td align="center" width="25%">
<img src="https://img.shields.io/badge/Cyberpunk-Future-ff0080?style=for-the-badge" alt="Cyberpunk Theme"/><br/>
<strong>Cyberpunk</strong><br/>
Pink & cyan futuristic vibes
</td>
<td align="center" width="25%">
<img src="https://img.shields.io/badge/Retro-Vintage-aa5500?style=for-the-badge" alt="Retro Theme"/><br/>
<strong>Retro</strong><br/>
Vintage computer colors
</td>
</tr>
</table>

---

## 📋 Commands Reference

### 🧭 **Navigation & Info**
```bash
whoami              # Display user information
ls [path]           # List directory contents  
cat <file>          # Display file contents
pwd                 # Print working directory
help                # Show all commands (color-coded!)
clear               # Clear terminal screen
history             # Show command history
```

### 🐙 **Git & GitHub**
```bash
git log             # Recent commits from GitHub API
git log --oneline   # Compact commit format
git log --repo <name> # Commits for specific repository
```

### 📞 **Contact & Files**
```bash
ssh contact         # Display contact information
curl resume.pdf     # Download resume (or show status)
open <target>       # Open links (github, linkedin, etc.)
```

### 🎪 **Fun Stuff**
```bash
neofetch           # System info with ASCII art
sudo hire me       # Send hiring inquiry with ASCII banner
sl                 # Steam locomotive (classic typo easter egg)
ping <host>        # Simulated network ping
man <command>      # Show manual pages
exit               # Try to exit (spoiler: you can't)
```

### 🤫 **Secret Commands**
*Discover hidden commands by exploring tab completion...*

<details>
<summary>🔍 Click to reveal secret commands</summary>

```bash
sln                # Beautiful ASCII rose 🌹
konami             # Classic cheat code 🎮
matrix             # Enter the Matrix 🔴💊
hack               # Fake hacking sequence 💻
coffee             # Developer fuel ☕
fortune            # Random programming wisdom 🔮
starwars           # May the Force be with you ⭐
rickroll           # Never gonna give you up 🕺
```

*Find more in [SECRETS.md](SECRETS.md)!*

</details>

---

## ⚙️ Configuration

### 📝 Edit `bio.config.json`

```json
{
  "identity": {
    "name": "Your Name",              // Required ✅
    "title": "Your Title",            
    "location": "City, Country",      
    "bio": "Your bio text",           
    "email": "you@example.com",       // Required ✅
    "github": "yourusername"          // Required ✅ (for git log)
  },
  "links": {
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourprofile",
    "resume": "/resume.pdf"
  },
  "projects": [
    {
      "slug": "project-name",         // Lowercase, hyphenated, unique
      "name": "Project Name",
      "short": "One-line description",
      "description": "Longer description for 'cat projects/slug'",
      "tech": ["Tech1", "Tech2"],
      "url": "https://github.com/you/project",
      "status": "active"              // active, wip, or archived
    }
  ],
  "skills": {
    "languages": ["JavaScript", "Python"],
    "frameworks": ["React", "Node.js"],
    "tools": ["Git", "Docker"]
  }
}
```

### 🎨 Customization Options

- **🖨️ Typewriter Speed** - Adjust in `src/terminal.js` (default: 5ms per character)
- **🎨 Custom Themes** - Add new themes in `style.css`
- **🎭 ASCII Art** - Replace `ascii/portrait.txt` with your own
- **⚡ New Commands** - Add to `src/commands/` directory

*See [CUSTOMIZATION.md](CUSTOMIZATION.md) for detailed guides.*

---

## 🛠️ Technical Details

<div align="center">

| Feature | Technology | Description |
|---------|------------|-------------|
| **Frontend** | Vanilla JavaScript ES6+ | Zero dependencies, pure JS modules |
| **Styling** | CSS3 with Custom Properties | Responsive design, theme system |
| **API** | GitHub REST API | Live commit data with caching |
| **Deployment** | GitHub Actions → Pages | Automatic deployment on push |
| **Performance** | Session Storage Caching | 60 req/hour GitHub API limit |
| **Accessibility** | Semantic HTML + ARIA | Screen reader friendly |

</div>

### 📊 **Performance Metrics**
- ⚡ **Load Time**: < 1 second
- 📦 **Bundle Size**: ~50KB (uncompressed)
- 🔄 **API Caching**: Instant on repeat calls
- 📱 **Mobile Support**: Full responsive design

---

## 🌟 What Makes This Special

<table>
<tr>
<td width="33%" align="center">
<h3>🚀 <strong>Fork & Go</strong></h3>
Edit one JSON file and deploy.<br/>
No complex setup required.
</td>
<td width="33%" align="center">
<h3>⚡ <strong>Zero Build</strong></h3>
Pure HTML, CSS, and vanilla JS.<br/>
Works in any modern browser.
</td>
<td width="33%" align="center">
<h3>🎮 <strong>Interactive</strong></h3>
Real terminal experience with<br/>
typewriter effects and themes.
</td>
</tr>
<tr>
<td width="33%" align="center">
<h3>🐙 <strong>Live Data</strong></h3>
Fetches real GitHub commits<br/>
via API with smart caching.
</td>
<td width="33%" align="center">
<h3>🎨 <strong>Beautiful</strong></h3>
Mac-style titlebar, multiple themes,<br/>
and smooth animations.
</td>
<td width="33%" align="center">
<h3>🤫 <strong>Easter Eggs</strong></h3>
Hidden commands and secrets<br/>
make it memorable and shareable.
</td>
</tr>
</table>

---

## 🚀 Deployment

### GitHub Pages (Recommended)

1. **Fork this repository**
2. **Enable GitHub Pages**: Settings → Pages → Source: GitHub Actions
3. **Push changes** to `main` branch
4. **Auto-deploy** happens via GitHub Actions

### Other Platforms

<details>
<summary>Deploy to Vercel, Netlify, or any static host</summary>

Since this is a static site with no build step, you can deploy anywhere:

- **Vercel**: Connect GitHub repo, deploy automatically
- **Netlify**: Drag & drop the folder or connect repo  
- **GitHub Pages**: Built-in with Actions workflow
- **Any Static Host**: Upload files via FTP/SFTP

</details>

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

<div align="center">

[![Contribute](https://img.shields.io/badge/Contribute-Welcome-brightgreen?style=for-the-badge)](CONTRIBUTING.md)

</div>

### 🎯 **Ways to Contribute**
- 🐛 **Bug Reports** - Found an issue? Let us know!
- ✨ **Feature Requests** - Have a cool idea? Share it!
- 🎨 **New Themes** - Create beautiful color schemes
- 🤫 **Secret Commands** - Add fun easter eggs
- 📚 **Documentation** - Improve guides and docs

*See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.*

---

## 📚 Documentation

<div align="center">

| Guide | Description |
|-------|-------------|
| [📖 **QUICKSTART.md**](QUICKSTART.md) | Get up and running in 5 minutes |
| [🎨 **CUSTOMIZATION.md**](CUSTOMIZATION.md) | Themes, colors, and customization |
| [🤝 **CONTRIBUTING.md**](CONTRIBUTING.md) | How to contribute to the project |
| [🤫 **SECRETS.md**](SECRETS.md) | Hidden commands and easter eggs |

</div>

---

## 🌐 Browser Support

<div align="center">

| Browser | Version | Status |
|---------|---------|--------|
| ![Chrome](https://img.shields.io/badge/Chrome-90+-4285F4?style=flat&logo=googlechrome&logoColor=white) | 90+ | ✅ Full Support |
| ![Firefox](https://img.shields.io/badge/Firefox-88+-FF7139?style=flat&logo=firefox&logoColor=white) | 88+ | ✅ Full Support |
| ![Safari](https://img.shields.io/badge/Safari-14+-000000?style=flat&logo=safari&logoColor=white) | 14+ | ✅ Full Support |
| ![Edge](https://img.shields.io/badge/Edge-90+-0078D4?style=flat&logo=microsoftedge&logoColor=white) | 90+ | ✅ Full Support |

</div>

---

## 📄 License

<div align="center">

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

[![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

**Feel free to fork, customize, and make it your own!**

</div>

---

## 🙏 Acknowledgments

<div align="center">

**Built with ❤️ and vanilla JavaScript**

*No frameworks were harmed in the making of this portfolio.*

### 🌟 **Star this repo if you found it useful!**

[![GitHub stars](https://img.shields.io/github/stars/DanixMP/terminal-bio?style=social)](https://github.com/DanixMP/terminal-bio/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/DanixMP/terminal-bio?style=social)](https://github.com/DanixMP/terminal-bio/network/members)

</div>

---

<div align="center">

**Made by [Mahdi Pourghaffar](https://github.com/DanixMP)**

*Computer Engineering Student · LLMs · Flutter · FUN*

</div>
