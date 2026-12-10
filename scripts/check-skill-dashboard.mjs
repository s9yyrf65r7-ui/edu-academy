import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const stats = [
  { id:'grammar', label:'Грамматика', attempts:8, correct:6, accuracy:75 },
  { id:'vocabulary', label:'Словарь', attempts:40, correct:34, accuracy:85 },
  { id:'listening', label:'Аудирование', attempts:4, correct:2, accuracy:50 },
  { id:'speaking', label:'Речь', attempts:3, correct:1, accuracy:33 },
  { id:'reading', label:'Чтение', attempts:0, correct:0, accuracy:0 },
  { id:'writing', label:'Письмо', attempts:30, correct:30, accuracy:100 }
];
const root = {
  innerHTML:'',
  querySelector(selector) {
    return selector === '[data-skill-practice]' ? { addEventListener() {} } : null;
  }
};
const select = {
  value:'en',
  dataset:{},
  addEventListener() {}
};
const localStorage = {
  getItem(key) {
    if (key === 'edu_last_language') return 'en';
    if (key === 'edu_language_levels') return JSON.stringify({en:'A1'});
    return null;
  },
  setItem() {}
};
const document = {
  head:{ appendChild() {} },
  getElementById(id) {
    if (id === 'eduSkillDashboard') return root;
    if (id === 'eduSkillLanguage') return select;
    return null;
  },
  createElement() { return { id:'', textContent:'' }; }
};
const window = {
  EDU:{
    quality:{
      report() {
        return { skills:stats, weak:[stats[2]], mistakes:[] };
      }
    }
  }
};
vm.runInNewContext(fs.readFileSync('edu-speaking-and-skills.js','utf8'), {
  window, document, localStorage, console
}, { filename:'edu-speaking-and-skills.js' });

window.initEduSkills();
assert.equal((root.innerHTML.match(/class="edu-skill-game-card"/g) || []).length,6,
  'All six skills must render as separate game cards');
assert.match(root.innerHTML,/Навыки персонажа/);
assert.match(root.innerHTML,/Уровень 2/);
assert.match(root.innerHTML,/6 верно из 8/);
assert.match(root.innerHTML,/73 XP навыков/);
assert.match(root.innerHTML,/Новичок/);
assert.match(root.innerHTML,/Мастер/);
assert.doesNotMatch(root.innerHTML,/edu-skill-track/,
  'Old plain progress bars must not be used');
assert.match(root.innerHTML,/data-skill-practice/,
  'Targeted practice action must remain available');

const html = fs.readFileSync('index.html','utf8');
const profileStart = html.indexOf('<section id="profile"');
const skillShortcut = html.indexOf('<strong>Мои навыки</strong>',profileStart);
const profilePremiumShortcut = html.indexOf('ea-plans-cta',profileStart);
assert.ok(skillShortcut > profileStart && (profilePremiumShortcut < 0 || skillShortcut < profilePremiumShortcut),
  'Profile skill shortcut must remain in profile; Premium tariff entry belongs on home');
const homeStart = html.indexOf('<section id="home"');
const homeEnd = html.indexOf('<section id="learn"', homeStart);
const home = html.slice(homeStart, homeEnd);
assert.match(home,/class="ea-plans-cta"[^>]*onclick="showPage\('premium'\)"/,
  'Premium tariff entry must be available from home');
const progressStart = html.indexOf('<section id="progress"');
const progressEnd = html.indexOf('<section id="profile"', progressStart);
const progressPage = html.slice(progressStart, progressEnd);
assert.doesNotMatch(home, /Навыки персонажа|Посмотреть мои навыки|edu-skills-shortcut/,
  'Skill dashboard shortcut must not occupy the main home page');
const languageLevelStart = html.indexOf('function openLanguageLevel(');
const languageLevelEnd = html.indexOf('/* PLACEMENT TEST', languageLevelStart);
const languageLevelCode = html.slice(languageLevelStart, languageLevelEnd);
assert.doesNotMatch(languageLevelCode, /Навыки языка|openSkills\(\)/,
  'Learning route must not contain a skill-map card or shortcut');
const quality = fs.readFileSync('edu-quality-system.js','utf8');
assert.doesNotMatch(quality, /renderPanel\(target, level\)/,
  'Large skill-map panel must not be injected into the learning route');
assert.doesNotMatch(home, /id="eduSkillDashboard"/,
  'Skill cards must not be embedded in the learning home');
assert.match(progressPage, /id="eduSkillDashboard"/,
  'Skill cards must remain on their dedicated page');
assert.match(progressPage, /onclick="closeSkills\(\)"/,
  'Skill page must return to the page that opened it');
console.log('Skill dashboard OK: six game-style cards, XP levels, mastery ranks, accuracy, dedicated page, language-course shortcut and no home shortcut.');
