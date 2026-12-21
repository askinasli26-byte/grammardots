# GrammarDots — Open Learning Toolkit

A privacy-conscious, dependency-free quiz engine and classroom activity for English teachers and independent learners.

**Project website:** [GrammarDots](https://grammardots.com) · [Activities](https://grammardots.com/en/activities) · [Teacher resources](https://grammardots.com/en/teachers)

**[Try the live demo](https://askinasli26-byte.github.io/grammardots/)** · [Automated tests](https://github.com/askinasli26-byte/grammardots/actions/workflows/test.yml)

## Purpose

GrammarDots is an independent educational initiative created by Aslıgül Aşkın, an English language teacher and MA student in English Language Teaching at Eastern Mediterranean University, Cyprus. The production site offers learning activities for Pre-A1–C2 learners in English and Turkish.

This is the **new public, MIT-licensed companion toolkit**: a deliberately small, reusable implementation built for sharing, not a dump of the private production site's code. The production website's full resource catalogue and adoption are separate from the usage of this repository. We welcome real feedback from educators and developers as the open-source project grows.

## What is available

- Standalone responsive classroom quiz, with English and Turkish interface instructions.
- 56 original editable sample questions across seven levels (Pre-A1 to C2), with explanations.
- Randomised practice, configurable session length, scores, feedback and mistake-only practice.
- Teacher-operated JSON import and example export — questions remain on the local device.
- A reusable, framework-free JavaScript quiz engine.
- Automated tests for validation, scoring, retry, shuffling and invalid inputs.
- Keyboard-operable controls, visible focus and status announcements.
- No registration, tracking, third-party service or app installation.

Questions use pedagogical level labels, not a validated CEFR proficiency assessment. Educator review and continuous improvement are welcome.

## Run locally

Clone or download the repository, then open `index.html` in a modern browser. No server or build step is required. Keep `quiz-engine.js` and `questions.js` in the same directory.

## Reuse as a library

Browser (load the engine as a classic script):
```html
<script src="quiz-engine.js"></script>
<script>
const quiz = GrammarDotsEngine.createSession([
  ["I ___ ready.", ["am", "is", "are"], 0, "Use am after I."]
]);
console.log(quiz.current());
console.log(quiz.submit(0));
quiz.next();
console.log(quiz.results());
</script>
```

Node.js:
```js
const { createSession, validateBank } = require("./quiz-engine.js");
const bank = require("./questions.js");
if (validateBank(bank).length === 0) {
  const session = createSession(bank.A1, { randomize: true, limit: 4 });
  console.log(session.current());
}
```

### API summary

| Method | Description |
| --- | --- |
| `validateBank(bank)` | Returns error messages for malformed content; empty array means valid. |
| `createSession(items, options)` | Creates a quiz session from an array of questions. Supports `randomize`, `limit` and an optional RNG. |
| `session.current()` | Returns prompt, options and progress, or null when finished. |
| `session.submit(index)` | Grades one zero-based option and returns feedback and the correct index. |
| `session.next()` | Advances only after an answer has been submitted. |
| `session.results()` | Returns totals, score, completion status and copies of missed questions. |

## Author custom activities

Use the teacher tools in the demo or edit the bank with this JSON structure:

```json
{
  "A1": [
    ["She ___ a teacher.", ["is", "am", "are"], 0, "Use is after she."]
  ]
}
```

Use original content or material you have rights to share. Include explanations and plausible alternatives; check that the correct option is unambiguous. Supported level keys are Pre-A1, A1, A2, B1, B2, C1 and C2. A custom bank can contain one or more of these levels.

## Test

With Node.js 20 or later, run:

```sh
node --test tests.cjs
```

The test suite checks all 56 questions and reusable engine behaviour. Functional tests do not replace teacher validation or manual accessibility testing.

## Contribute

Open an issue or pull request for a reproducible bug, an accessibility improvement, a translation, or original classroom-ready items. Include the expected behaviour or target level, and avoid posting learner records, names, credentials or personal information.

Initial priorities: educator review, additional activity types, more locales, screen-reader and mobile testing, and clear documentation for integrations.

## Licence

MIT applies to the code and original sample items in this repository only. Content outside this repository on the production site is not automatically licensed.

[MIT licence](LICENSE) · [Academic profile](https://grammardots.com/en/academic-profile) · [Work with GrammarDots](https://grammardots.com/en/work-with-us)
