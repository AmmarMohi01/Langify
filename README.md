# Langify — Gamified Language Learning

A React-based vocabulary learning prototype that makes short practice sessions interactive and measurable.

## Implemented
- Eight beginner Spanish-to-English vocabulary questions
- Immediate feedback, points, streaks and lesson progress
- End-of-lesson review of missed vocabulary
- Restartable lessons and a responsive, keyboard-accessible interface
- React Testing Library tests for correct answers, incorrect answers and lesson completion

## Stack
React 18, JavaScript, CSS, Create React App, React Testing Library.

## Run locally
```bash
cd frontend-langify
npm ci
npm start
```
Open the local development server shown in the terminal.

## Test and build
```bash
npm test -- --watchAll=false
npm run build
```

## Architecture
The current prototype keeps vocabulary content and session state in the React frontend. Answer validation updates points and streaks; missed cards are collected for review. No account, API key or external service is required.

## Roadmap
- Persist learner progress and support spaced repetition.
- Add a backend API, user authentication and database storage.
- Add instructor-authored lessons and multilingual content.
- Evaluate accessibility and learning outcomes with consenting users.

## Status
Local frontend prototype; backend, adaptive AI and deployment are future work. Tests are included; this revision has not been independently run against an installed npm environment. No engagement or learning improvement claims are made.
