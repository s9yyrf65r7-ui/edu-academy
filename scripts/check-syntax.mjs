import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');
const sourceFiles = ['english-a1-curriculum.js', 'multilingual-curriculum.js', 'education-engine.js'];

sourceFiles.forEach((path) => {
  const source = fs.readFileSync(path, 'utf8');
  new vm.Script(source, { filename: path });
});

const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attrs]) => !/\bsrc\s*=/.test(attrs));

if (inlineScripts.length === 0) {
  throw new Error('No inline JavaScript blocks found in index.html');
}

inlineScripts.forEach(([, , code], index) => {
  new vm.Script(code, { filename: `index.html:inline-script-${index + 1}` });
});

console.log(`JavaScript syntax OK: ${sourceFiles.join(', ')} + ${inlineScripts.length} inline script(s) in index.html`);
