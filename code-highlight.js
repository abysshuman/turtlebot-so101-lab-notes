export const languageLabels = {
  bash: 'Bash',
  powershell: 'PowerShell',
  python: 'Python',
  xml: 'XML',
  ini: 'INI',
  text: '텍스트',
};

const pythonKeywords = new Set(
  'and as assert async await break case class continue def del elif else except False finally for from global if import in is lambda match None nonlocal not or pass raise return True try while with yield'.split(' '),
);

const shellCommands = new Set(
  'apt cd colcon conda curl dpkg echo export ffmpeg find gazebo git ls mkdir nano notepad pip ping pwd py python python3 ros2 rosdep source ssh sudo test uv wget winget wsl'.split(' '),
);

const strings = String.raw`"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'`;
const number = String.raw`(?:\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)`;
const word = String.raw`[A-Za-z_][\w.-]*`;

const grammars = {
  python: new RegExp(`(?<comment>#.*)|(?<string>${strings})|(?<number>${number})|(?<word>${word})`, 'g'),
  bash: shellGrammar(),
  powershell: shellGrammar(),
  xml: new RegExp(`(?<comment><!--.*(?:-->|$))|(?<string>${strings})|(?<keyword></?[A-Za-z_][\\w:.-]*|/?>)|(?<word>${word})`, 'g'),
  ini: new RegExp(`(?<comment>[#;].*)|(?<keyword>\\[[^\\]]+\\])|(?<string>${strings})|(?<number>${number})|(?<word>${word})`, 'g'),
};

function shellGrammar() {
  return new RegExp(
    `(?<comment>#.*)|(?<string>${strings})|(?<variable>\\$\\{[^}]+\\}|\\$[\\w:]+)|(?<option>--?[a-zA-Z][\\w.-]*)|(?<number>${number})|(?<word>${word})`,
    'g',
  );
}

function wordKind(word, language) {
  if (language === 'python') return pythonKeywords.has(word) ? 'keyword' : '';
  if (language === 'xml' || language === 'ini') return 'option';
  if (shellCommands.has(word.toLowerCase()) || /^(?:lerobot-|[A-Z][a-z]+-[A-Z])/.test(word)) return 'keyword';
  return '';
}

export function appendHighlightedLine(destination, line, language) {
  const grammar = grammars[language];
  if (!grammar) {
    destination.textContent = line;
    return;
  }
  let offset = 0;
  for (const match of line.matchAll(grammar)) {
    if (match.index > offset) destination.append(line.slice(offset, match.index));
    const group = Object.keys(match.groups).find(key => match.groups[key] !== undefined);
    const kind = group === 'word' ? wordKind(match[0], language) : group;
    if (kind) {
      const token = document.createElement('span');
      token.className = 'syntax-' + kind;
      token.textContent = match[0];
      destination.append(token);
    } else {
      destination.append(match[0]);
    }
    offset = match.index + match[0].length;
  }
  if (offset < line.length) destination.append(line.slice(offset));
}
