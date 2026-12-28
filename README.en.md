# Kvalimetr

[![License: MIT](https://img.shields.io/badge/license-MIT-3d5f8a)](LICENSE)

[RU](README.md)

An exam trainer. Tests are drawn at random from large banks of hard questions; after a test you get an error review and can retake the same set.

**Open the app:** https://a160lkn.github.io/kvalimetr/

![Kvalimetr home screen: subjects and starting a test](docs/screenshot.png)

The whole app is the `index.html` file and the `fonts` folder. It needs no server, build, sign-up or third-party services. Without the `fonts` folder it still works, with a system font. The interface is in Russian.

## About

- **Purpose:** A trainer for exam-style tests.
- **Problem it solves:** Practise on large question banks with error review — no sign-up, server or installation.
- **Who it is for:** Anyone preparing for tests in the covered subjects.
- **Status:** Published on GitHub Pages; the question bank is validated in CI.

## Subjects

| Subject | Questions in the bank | Content |
|---|---:|---|
| English | 106 | Grammar, vocabulary, reading comprehension (questions in English) |
| Analytical thinking | 230 | Logic, argument analysis, numeric and verbal problems, data tables |
| Algorithms and data structures | 216 | Complexity, sorting, trees, heaps, hashing, graphs, DP |
| Databases | 150 | SQL, NULL, JOIN, window functions, normalisation, transactions, indexes |

There is also a **mixed test**: 10 questions from each subject with a score per subject.

## How it works

- **Test** — 20 random questions from a subject: 75% hard and 25% medium, no easy ones.
- **Variety** — questions the user has not seen yet come first; tasks from the same template never appear twice in one test.
- **Shuffling** — question and answer order changes on every attempt.
- **Result** — score, correct and wrong answers, percentage and grade: "Excellent" from 85%, "Good" from 70%, "Satisfactory" from 50%.
- **Error review** — the question, the chosen answer, the correct answer and an explanation.
- **Retake** — the same set in a new order compared with the previous attempt; a new test can be built as well.
- **Storage** — an unfinished test and the best result are kept in the browser's `localStorage`. There are no accounts or sync.

## Where the questions come from

- **Hand-written questions** — the `EN`, `AN`, `ALGO`, `DB` arrays in `index.html`. Format:
  ```js
  ["h" | "m", "Topic", "Question text", ["correct", "wrong", "wrong", "wrong"], "Explanation", "R1" /* optional: reading text id */]
  ```
  The correct answer always comes first; options are shuffled when shown.
- **Generated questions** — the `G_AN`, `G_ALGO`, `G_DB` arrays. Each template gets random parameters and computes the correct answer in code: for example, it traces a sort, traverses a graph or runs SQL logic over the table shown. The random generator uses a fixed seed, so the bank is the same on every run and a retake gets the same set. Each template yields up to 8 unique questions (`PER_GEN`).

### Adding a question

1. Add a row to the relevant array in the format above.
2. Make sure all four options differ and explain why the correct one is correct.
3. To add a subject, create the arrays and an entry in `SUBJECTS`, then add the key to `ORDER`.

## Question bank validation

`scripts/validate.mjs` builds the bank exactly as the app does and checks that:

- every question has text, a topic, an `h`/`m` difficulty and an explanation;
- there are exactly 4 non-empty, distinct options;
- there are no duplicate questions or ids, and reading-text references exist;
- the text contains no `undefined`/`NaN` — a sign of a broken generator;
- every subject has at least 100 questions and enough distinct tasks for a 15 + 5 test;
- two builds in a row produce the same bank — otherwise a retake would get different questions;
- `APP_VERSION` is valid SemVer and has a section in `CHANGELOG.md`.

```bash
node scripts/validate.mjs
```

The check runs on GitHub on every push to `main` and every pull request (`.github/workflows/validate.yml`).

## Running

Open `index.html` in a browser, or start a local server:

```bash
python3 -m http.server 8000
```

and go to http://localhost:8000.

## Versions and releases

Versions follow [Semantic Versioning](https://semver.org/) — `MAJOR.MINOR.PATCH`:

- **PATCH** (1.0.0 → 1.0.1) — bug fixes and question fixes without new features;
- **MINOR** (1.0.0 → 1.1.0) — new features, subjects or a notable extension of the question bank, backwards compatible;
- **MAJOR** (1.0.0 → 2.0.0) — incompatible changes, for example progress saved in the browser can no longer be read.

The version lives in one place — the `APP_VERSION` constant in `index.html`; the release link at the bottom of the page is built from it. All changes are listed in [CHANGELOG.md](CHANGELOG.md) (in Russian), newest first.

To release a version:

1. On a branch, bump `APP_VERSION` and add a `## [X.Y.Z] — YYYY-MM-DD` section at the top of `CHANGELOG.md` with the non-empty categories out of Added, Changed, Improved, Fixed, Removed, Security, Performance; technical details go into `<details>`.
2. Open a pull request: the check rejects a version without a `CHANGELOG.md` section.
3. Once merged into `main`, the site updates and `.github/workflows/release.yml` creates the `vX.Y.Z` tag and a [GitHub release](https://github.com/A160LKN/kvalimetr/releases) with the text from `CHANGELOG.md`. If the tag already exists, no release is created.

Changes without a new version (such as README edits) accumulate in `main` and ship with the next release.

## Authorship and license

© 2026 Aibol Kazbayev. The source code is available under the MIT License ([LICENSE](LICENSE)): you may use, modify and distribute it provided the copyright notice is kept. The project name and visual identity are not licensed.

Questions and suggestions — [aibolkazbayev@gmail.com](mailto:aibolkazbayev@gmail.com) · [LinkedIn](https://www.linkedin.com/in/aibolkazbayev/). Vulnerabilities — see the [security policy](https://github.com/A160LKN/.github/blob/main/SECURITY.md).
