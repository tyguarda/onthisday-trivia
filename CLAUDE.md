# OnThisDay Trivia — Project Overview

## What We're Building
A web-based trivia game where players answer fill-in-the-blank questions about real historical events that occurred on today's date. A 3D globe rotates to the geographic location of each event as the player progresses through questions.

## Core Gameplay
- 12 questions per game, each tied to a real "on this day" historical event
- Fill-in-the-blank format: "On this day in 1969, _____ became the first man to walk on the moon"
- 1 guess per question
- Scoring: 0–100 points per question based on how close the answer is to the correct word (fuzzy matching via Levenshtein distance)
- Total possible score: 1200 points
- Globe animates/rotates to the event's geographic location with each new question

## Tech Stack
- **Frontend:** React (Vite scaffold)
- **Globe:** globe.gl
- **Styling:** TBD
- **Data:** Hardcoded JSON to start; Python script to pull from API later

## Component Tree
```
App                  ← owns state: currentQuestion, score, questionIndex
├── GlobeView        ← receives: location (lat/lng from current question)
├── QuestionCard     ← receives: question data, sends up: user's answer
└── ScoreBoard       ← receives: score, questionIndex
```

## Data Shape (questions.js)
```js
{
  id: 1,
  question: "On this day in 1969, _____ became the first man to walk on the moon",
  answer: "Armstrong",
  location: { lat: 28.5, lng: -80.6, name: "Kennedy Space Center, USA" },
  year: 1969,
  category: "Science"
}
```

## State (lives in App)
- `currentQuestionIndex` — which question we're on (0–11)
- `score` — running total points
- `gamePhase` — "playing" | "finished"

## Scoring Logic
- Compare user input to `answer` field using Levenshtein distance
- Exact match = 100 points
- Close match = partial points
- No match = 0 points

## Future Features
- Python script to pull real "on this day" events from Wikipedia or Numbers API
- Categories / difficulty tiers
- Leaderboard
- Animations on correct/incorrect answers
