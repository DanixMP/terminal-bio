// Terminal.bio — File and contact commands

export function sshContact(config) {
  const lines = [
    { text: 'Contact Information', color: 'green' },
    { text: '', color: 'white' },
    { text: `Email:    ${config.identity.email}`, color: 'white' },
  ];

  if (config.links.github) {
    lines.push({ text: `GitHub:   ${config.links.github}`, color: 'blue' });
  }

  if (config.links.linkedin) {
    lines.push({ text: `LinkedIn: ${config.links.linkedin}`, color: 'blue' });
  }

  return lines;
}

export function curlResume(config) {
  return [
    { text: '📄 Resume requested...', color: 'yellow' },
    { text: 'Status: Still on the way! 🚧', color: 'dim' },
    { text: '', color: 'white' },
    { text: 'Check back soon for the latest version.', color: 'green' }
  ];
}

export function curlParrot() {
  const parrot = [
    '                                                  ',
    '                    ▄▄▄▄▄▄▄                       ',
    '                ▄▄██████████▄▄                    ',
    '              ▄████▀▀▀▀▀▀████▄                    ',
    '             ████▀        ▀███▄                   ',
    '            ███▀   ▄▄▄▄    ▀███                   ',
    '           ███   ▄█████▄    ███                   ',
    '          ███   ███████▀    ███                   ',
    '          ███   ▀█████▀    ▄██▀                   ',
    '          ▀███▄   ▀▀▀    ▄███▀                    ',
    '           ▀████▄▄▄▄▄▄▄████▀                      ',
    '             ▀▀██████████▀                        ',
    '                 ▀▀▀▀▀▀                           ',
    '                                                  ',
    '              Party Parrot!                       '
  ];

  return parrot.map(line => ({ text: line, color: 'yellow' }));
}
