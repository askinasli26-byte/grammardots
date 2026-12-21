# GrammarDots — Open Learning Toolkit

Free, reusable browser-based tools for English teachers and independent learners.

**Website:** https://grammardots.com | **Teacher resources:** https://grammardots.com/en/teachers

## About GrammarDots

GrammarDots is an independent English-learning initiative created by Aslıgül Aşkın, an English language teacher and MA student in English Language Teaching at Eastern Mediterranean University, Cyprus. The public platform offers English and Turkish learning resources for learners from Pre-A1 through C2.

This repository is the new open-source companion project to GrammarDots, not the production website's complete source code. It starts with a small standalone classroom quiz that educators can reuse and adapt, with the goal of growing a collection of practical open learning tools.

## Classroom Grammar Quiz

The first available component, [index.html](index.html), provides:

- Seven practice levels: Pre-A1, A1, A2, B1, B2, C1 and C2.
- Twenty-one original sample questions with answer explanations.
- Immediate feedback, progress indicators and score summaries.
- A mistake-only retry mode and keyboard-accessible controls.
- Responsive, dependency-free HTML, CSS and JavaScript.
- No registration, cookies, analytics, or external network requests during practice.

The level labels are teaching-oriented practice labels, not certified CEFR assessments. The sample bank is a starting point for educator review, adaptation and expansion.

## Getting started

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Choose a level, answer the questions and review the explanations.

No server, API key, build step or installation is required.

## Customising activities

Teachers and developers can add new questions by editing the `BANK` object in `index.html`. Each item contains a prompt, an array of answer options, the zero-based correct option index and a concise explanation. Keep the correct index within the options array and use explanations that teach the underlying language concept.

## Contributing

Educators, accessibility reviewers and developers are welcome to propose corrections, additional original questions, translations, accessibility improvements or reusable activity components through issues and pull requests. Please include the target level, a clear rationale and original or appropriately licensed content.

Never include personal information, classroom records, passwords or learner answers in contributions.

## Roadmap

- Expand and review the sample question bank.
- Separate core quiz logic and content for easier reuse.
- Add automated tests and accessibility checks.
- Explore additional classroom-friendly activity formats and localisation.

## Licence

The code and original sample material in this repository are available under the [MIT License](LICENSE). Content elsewhere on the GrammarDots website is not automatically covered by this licence.

## Learn more

- [GrammarDots activities](https://grammardots.com/en/activities)
- [Teacher resources](https://grammardots.com/en/teachers)
- [Academic profile](https://grammardots.com/en/academic-profile)
- [Work with GrammarDots](https://grammardots.com/en/work-with-us)
