// Terminal.bio — Easter egg commands

export async function neofetch(config) {
  const ascii = [
    '    ╭─────────────────╮',
    '    │                 │',
    '    │   ┌─────────┐   │',
    '    │   │  o   o  │   │',
    '    │   │    ▽    │   │',
    '    │   └─────────┘   │',
    '    │                 │',
    '    ╰─────────────────╯'
  ];

  const info = [
    '',
    `${config.identity.name}`,
    '─'.repeat(config.identity.name.length),
    `OS: Terminal.bio`,
    `Host: ${config.identity.location}`,
    `Shell: bash`,
    `Terminal: xterm-256color`,
    `Uptime: ${getRandomUptime()}`,
    '',
    'Skills: ' + Object.keys(config.skills).join(', '),
    '',
    '████ ████ ████ ████ ████ ████ ████ ████'
  ];

  const maxAsciiLength = Math.max(...ascii.map(l => l.length));
  const combined = [];

  for (let i = 0; i < Math.max(ascii.length, info.length); i++) {
    const asciiLine = (ascii[i] || '').padEnd(maxAsciiLength + 4);
    const infoLine = info[i] || '';
    combined.push({ text: asciiLine + infoLine, color: i < ascii.length ? 'blue' : 'white' });
  }

  return combined;
}

export async function sudoHireMe(config) {
  // This function should be called in two phases
  // Phase 1: prompt for password
  // Phase 2: show banner and open mailto
  
  const banner = [
    '',
    '  ██╗  ██╗██╗██████╗ ███████╗    ███╗   ███╗███████╗',
    '  ██║  ██║██║██╔══██╗██╔════╝    ████╗ ████║██╔════╝',
    '  ███████║██║██████╔╝█████╗      ██╔████╔██║█████╗  ',
    '  ██╔══██║██║██╔══██╗██╔══╝      ██║╚██╔╝██║██╔══╝  ',
    '  ██║  ██║██║██║  ██║███████╗    ██║ ╚═╝ ██║███████╗',
    '  ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚══════╝    ╚═╝     ╚═╝╚══════╝',
    ''
  ];

  const email = config.easter_eggs?.hire_me_email || config.identity.email;
  const subject = config.easter_eggs?.hire_me_subject || 'Hiring Inquiry';
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  setTimeout(() => {
    window.open(mailtoUrl, '_blank');
  }, 500);

  return [
    ...banner.map(line => ({ text: line, color: 'green' })),
    { text: `Opening email client to ${email}...`, color: 'dim' }
  ];
}

export function rmRf() {
  return [
    { text: 'rm: cannot remove '/': Permission denied', color: 'red' },
    { text: '', color: 'white' },
    { text: 'Just kidding. Your files are safe. 😊', color: 'green' }
  ];
}

export function ping(host) {
  const responses = [
    `PING ${host} (93.184.216.34): 56 data bytes`,
    `64 bytes from 93.184.216.34: icmp_seq=0 ttl=56 time=12.3 ms`,
    `64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=11.8 ms`,
    `64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=12.1 ms`,
    `64 bytes from 93.184.216.34: icmp_seq=3 ttl=56 time=11.9 ms`,
    `^C`,
    `--- ${host} ping statistics ---`,
    `4 packets transmitted, 4 packets received, 0.0% packet loss`,
    `round-trip min/avg/max/stddev = 11.8/12.0/12.3/0.2 ms`,
    ``,
    `(This is a simulated ping. No actual packets were harmed.)`,
  ];

  return responses.map(line => ({ text: line, color: 'white' }));
}

export function sl() {
  const train = [
    '      ====        ________                ___________    ',
    '  _D _|  |_______/        \\__I_I_____===__|_________|   ',
    '   |(_)---  |   H\\________/ |   |        =|___ ___|     ',
    '   /     |  |   H  |  |     |   |         ||_| |_||     ',
    '  |      |  |   H  |__--------------------| [___] |     ',
    '  | ________|___H__/__|_____/[][]~\\_______|       |     ',
    '  |/ |   |-----------I_____I [][] []  D   |=======|____ ',
    '__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__|_',
    ' |/-=|___|=O=====O=====O=====O   |_____/~\\___/          ',
    '  \\_/      \\__/  \\__/  \\__/  \\__/      \\_/             ',
    '',
    'You typed "sl" instead of "ls". Here\'s a steam locomotive for your trouble.'
  ];

  return train.map((line, i) => ({ 
    text: line, 
    color: i < train.length - 2 ? 'yellow' : 'dim' 
  }));
}

export function manWhoami() {
  const manPage = [
    'WHOAMI(1)                    User Commands                   WHOAMI(1)',
    '',
    'NAME',
    '       whoami - print effective user name',
    '',
    'SYNOPSIS',
    '       whoami [OPTION]...',
    '',
    'DESCRIPTION',
    '       Print the user name associated with the current effective user ID.',
    '       Same as id -un.',
    '',
    'OPTIONS',
    '       --help display this help and exit',
    '',
    '       --version',
    '              output version information and exit',
    '',
    'AUTHOR',
    '       Written by Richard Mlynarik.',
    '',
    'SEE ALSO',
    '       id(1), who(1)',
    '',
    '                                                            WHOAMI(1)'
  ];

  return manPage.map(line => ({ text: line, color: 'white' }));
}

export function exit() {
  return [
    { text: '', color: 'white' },
    { text: '♪ You can check out any time you like, but you can never leave ♪', color: 'purple' },
    { text: '', color: 'white' },
    { text: '(Just close the browser tab if you really want to leave)', color: 'dim' }
  ];
}

export async function sln() {
  const rose = [
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⢔⣒⠂⣀⣀⣤⣄⣀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⣴⣿⠋⢠⣟⡼⣷⠼⣎⣼⢇⣿⣄⠱⣄',
    '⠀⠀⠀⠀⠀⠀⠹⣿⡀⣆⠙⠢⠐⠉⠉⣴⣾⣽⢟⡰⠃',
    '⠀⠀⠀⠀⠀⠀⠀⠈⢿⣿⣦⠀⠤⢴⣿⠿⢋⣴⡏⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⢸⡙⠻⣿⣶⣦⣭⣉⠁⣿⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⣷⠀⠈⠉⠉⠉⠉⠇⡟⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⢀⠀⠀⣘⣦⣀⠀⠀⣀⡴⠊⠀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠈⠙⠛⠛⢻⣿⣿⣿⣿⠻⣧⡀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠫⣿⠉⠻⣇⠘⠓⠂⣀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠈⠉⠉⠉⠀⠀',
    '⢶⣾⣿⣿⣿⣿⣿⣶⣄⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀',
    '⠀⠹⣿⣿⣿⣿⣿⣿⣿⣧⠀⢸⣿⠀⠀⠀⠀⠀⠀⠀⠀',
    '⠀⠀⠈⠙⠻⢿⣿⣿⠿⠛⣄⢸⡇⠀⠀⠀⠀⠀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⣿⡇⠀⠀⠀⠀⠀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⡁⠀⠀⠀⠀⠀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⠁⠀⠀⠀⠀⠀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀',
    '',
    '',
    '    "A rose by any other name would smell as sweet."',
    '                                    - William Shakespeare'
  ];

  return rose.map((line, i) => {
    if (i < rose.length - 3) {
      return { text: line, color: 'red' };
    } else if (i === rose.length - 3) {
      return { text: line, color: 'white' };
    } else {
      return { text: line, color: 'dim' };
    }
  });
}

export function konami() {
  const konamiArt = [
    '↑ ↑ ↓ ↓ ← → ← → B A',
    '',
    '██╗  ██╗ ██████╗ ███╗   ██╗ █████╗ ███╗   ███╗██╗',
    '██║ ██╔╝██╔═══██╗████╗  ██║██╔══██╗████╗ ████║██║',
    '█████╔╝ ██║   ██║██╔██╗ ██║███████║██╔████╔██║██║',
    '██╔═██╗ ██║   ██║██║╚██╗██║██╔══██║██║╚██╔╝██║██║',
    '██║  ██╗╚██████╔╝██║ ╚████║██║  ██║██║ ╚═╝ ██║██║',
    '╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝',
    '',
    '🎮 30 Lives Unlocked! 🎮',
    'You found the legendary cheat code!'
  ];

  return konamiArt.map((line, i) => {
    if (i === 0) return { text: line, color: 'yellow' };
    if (i >= 2 && i <= 7) return { text: line, color: 'green' };
    if (i >= 9) return { text: line, color: 'purple' };
    return { text: line, color: 'white' };
  });
}

export function matrix() {
  const matrixLines = [
    'Wake up, Neo...',
    '',
    '01001000 01100101 01101100 01101100 01101111',
    '01010111 01101111 01110010 01101100 01100100',
    '',
    '█▓▒░ THE MATRIX HAS YOU ░▒▓█',
    '',
    'Follow the white rabbit... 🐰',
    '',
    '⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿',
    '⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿',
    '⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿'
  ];

  return matrixLines.map((line, i) => {
    if (i === 0) return { text: line, color: 'red' };
    if (i === 2 || i === 3) return { text: line, color: 'green' };
    if (i === 5) return { text: line, color: 'green' };
    if (i === 7) return { text: line, color: 'white' };
    if (i >= 9) return { text: line, color: 'green' };
    return { text: line, color: 'white' };
  });
}

export async function hack() {
  const hackSequence = [
    'Initializing hack sequence...',
    'Connecting to mainframe... ✓',
    'Bypassing firewall... ✓',
    'Cracking encryption... ✓',
    'Accessing database... ✓',
    'Downloading files... ✓',
    '',
    '🔓 SYSTEM COMPROMISED 🔓',
    '',
    'Just kidding! This is a fake hacking sequence.',
    'Real hacking is illegal and unethical. 😉'
  ];

  return hackSequence.map((line, i) => {
    if (i === 0) return { text: line, color: 'yellow' };
    if (i >= 1 && i <= 5) return { text: line, color: 'green' };
    if (i === 7) return { text: line, color: 'red' };
    if (i >= 9) return { text: line, color: 'dim' };
    return { text: line, color: 'white' };
  });
}

export function coffee() {
  const coffeeArt = [
    '      ☕ Coffee Break ☕',
    '',
    '                   (',
    '                    )',
    '               ┌─────┐',
    '               │     │]',
    '               │     │]',
    '               │     │]',
    '               └─────┘',
    '',
    'But first, coffee... ☕',
    'Fuel for developers since 1901!'
  ];

  return coffeeArt.map((line, i) => {
    if (i === 0) return { text: line, color: 'yellow' };
    if (i >= 2 && i <= 8) return { text: line, color: 'yellow' };
    if (i >= 10) return { text: line, color: 'dim' };
    return { text: line, color: 'white' };
  });
}

export function fortune() {
  const fortunes = [
    'A bug in the code is worth two in the documentation.',
    'The best way to debug is to think like a computer.',
    'Code never lies, comments sometimes do.',
    'There are only 10 types of people: those who understand binary and those who don\'t.',
    'Programming is like writing a book... except if you miss a single comma on page 126, the whole thing makes no sense.',
    'The most likely way for the world to be destroyed is by accident. That\'s where we come in; we\'re computer programmers.',
    'It works on my machine! 🤷‍♂️',
    'Debugging is twice as hard as writing the code. So if you write the code as cleverly as possible, you are not smart enough to debug it.',
    'The best error message is the one that never shows up.',
    'Real programmers count from 0.'
  ];

  const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];

  return [
    { text: '🔮 Fortune Cookie 🔮', color: 'yellow' },
    { text: '', color: 'white' },
    { text: `"${randomFortune}"`, color: 'blue' },
    { text: '', color: 'white' },
    { text: '...in bed! 😄', color: 'dim' }
  ];
}

export function starwars() {
  const starWarsArt = [
    '    ╔═══════════════════════════════════╗',
    '    ║                                   ║',
    '    ║    ⭐ A long time ago in a        ║',
    '    ║       galaxy far, far away...     ║',
    '    ║                                   ║',
    '    ╚═══════════════════════════════════╝',
    '',
    '         ██████╗ ████████╗ █████╗ ██████╗ ',
    '        ██╔════╝ ╚══██╔══╝██╔══██╗██╔══██╗',
    '        ╚█████╗     ██║   ███████║██████╔╝',
    '         ╚═══██╗    ██║   ██╔══██║██╔══██╗',
    '        ██████╔╝    ██║   ██║  ██║██║  ██║',
    '        ╚═════╝     ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝',
    '',
    '        ██╗    ██╗ █████╗ ██████╗ ███████╗',
    '        ██║    ██║██╔══██╗██╔══██╗██╔════╝',
    '        ██║ █╗ ██║███████║██████╔╝███████╗',
    '        ██║███╗██║██╔══██║██╔══██╗╚════██║',
    '        ╚███╔███╔╝██║  ██║██║  ██║███████║',
    '         ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝',
    '',
    '    May the Force be with you, young developer!'
  ];

  return starWarsArt.map((line, i) => {
    if (i >= 0 && i <= 5) return { text: line, color: 'yellow' };
    if (i >= 7 && i <= 19) return { text: line, color: 'blue' };
    if (i >= 21) return { text: line, color: 'green' };
    return { text: line, color: 'white' };
  });
}

export function rickroll() {
  const rickRoll = [
    '🎵 Never gonna give you up 🎵',
    '🎵 Never gonna let you down 🎵',
    '🎵 Never gonna run around and desert you 🎵',
    '🎵 Never gonna make you cry 🎵',
    '🎵 Never gonna say goodbye 🎵',
    '🎵 Never gonna tell a lie and hurt you 🎵',
    '',
    '🕺 You just got Rick Rolled! 🕺',
    '',
    'We\'ve known each other for so long...',
    'Your heart\'s been aching, but you\'re too shy to say it! :)'
  ];

  return rickRoll.map((line, i) => {
    if (i >= 0 && i <= 5) return { text: line, color: 'purple' };
    if (i === 7) return { text: line, color: 'red' };
    if (i >= 9) return { text: line, color: 'dim' };
    return { text: line, color: 'white' };
  });
}

// Helper function
function getRandomUptime() {
  const hours = Math.floor(Math.random() * 24) + 1;
  const minutes = Math.floor(Math.random() * 60);
  return `${hours} hours, ${minutes} minutes`;
}
