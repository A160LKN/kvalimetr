// Проверка страницы переезда: адрес kanExam везде один, для версии есть раздел в CHANGELOG.md.
// Запуск: node scripts/validate.mjs
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const html = read("index.html");
const URL_NEW = "https://kan-self.vercel.app/exam";
const version = html.match(/^const APP_VERSION="(\d+\.\d+\.\d+)";/m)?.[1];

const errors = [];
if (!html.includes(`http-equiv="refresh" content="0; url=${URL_NEW}"`)) errors.push("Нет перехода на kanExam");
if (!html.includes(`<a href="${URL_NEW}">`)) errors.push("Нет ссылки на kanExam");
if (!version) errors.push("Не найдена версия APP_VERSION в формате X.Y.Z");
else if (!read("CHANGELOG.md").includes(`\n## [${version}]`)) errors.push(`В CHANGELOG.md нет раздела ## [${version}]`);

for (const e of errors) console.error(`✗ ${e}`);
if (errors.length) process.exit(1);
console.log(`✓ Версия ${version}: переход на ${URL_NEW}`);
