// Terminal.bio — Output renderer

export function render(lines) {
  if (!Array.isArray(lines)) {
    lines = [lines];
  }

  return lines
    .map(line => {
      if (typeof line === 'string') {
        return `<div class="terminal-output-line">${escapeHtml(line)}</div>`;
      }
      
      const color = line.color || 'white';
      const text = escapeHtml(line.text || '');
      
      return `<div class="terminal-output-line"><span data-color="${color}">${text}</span></div>`;
    })
    .join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
