// Bundle local scripts in their actual loading order. Supabase deploys each function separately.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const source = path => fs.readFileSync(path, 'utf8');
export const files = [...source('index.html').matchAll(/<script src="([\w-]+\.js)\?/g)].map(m=>m[1]);
export const courseFiles = files.slice(0, files.indexOf('education-engine.js'));
export function build() {
  const legacy = source('english-a1-curriculum.js')
    .replace('const EDU=window.EDU=window.EDU||{};', 'const EDU = globalThis.EDU = globalThis.EDU || {};')
    + '\n\n/* Additional authored language courses and level expansions. */\n'
    + source('multilingual-curriculum.js')
      .replace('const EDU = window.EDU = window.EDU || {};', 'const root = globalThis as typeof globalThis & { EDU?: any };\n  const EDU = root.EDU = root.EDU || {};');
  const end = '\n\nexport const authoredCurriculum = (globalThis as typeof globalThis & { EDU: any }).EDU.authoredCurriculum;\n';
  const bridge = '\n\nconst masteryRoot = globalThis as typeof globalThis & { EDU: any };\nexport const legacyEnglish = {...masteryRoot.EDU.authoredCurriculum.en};\nconst window = masteryRoot;\n';
  return {
    'supabase/functions/friends/battle-curriculum.ts': legacy + end,
    'supabase/functions/learning-sync/curriculum.ts': legacy + bridge + courseFiles.slice(2).map(source).join('\n') + '\nexport const answers = masteryRoot.EDU.answers;\nexport const practiceCore = masteryRoot.EDU.practiceCore;' + end
  };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [file, body] of Object.entries(build())) fs.writeFileSync(file, body);
}
