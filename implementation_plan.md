# Implementation Plan - TOEFL Reading Test App

## User Review Required
> [!IMPORTANT]
> The app will verify that *every* question is answered before enabling the "Next" button. This is stricter than the real TOEFL (where you can skip and come back), but matches your specific request ("only could continue to the next question if the previous question is done").

## Proposed Changes
### Data Structure
The application will be driven by a `data.js` file containing an array of 4 objects (one per reading section).

```javascript
[
  {
    id: 1,
    title: "The Globe Theater",
    passage: "The Globe Theater, where most of Shakespeare's plays...",
    questions: [
      {
        id: 1,
        text: "This passage most likely came from a longer work on...",
        options: [
          "English deductive trivia", 
          "English monumental constructions", 
          "the history of the English theater", 
          "notable English disasters"
        ],
        correctAnswer: 2 // 0-indexed
      },
      // ... 9 more questions
    ]
  },
  // ... 3 more sections
]
```

### Architecture
#### [NEW] [index.html](file:///C:/Users/erlan/.gemini/antigravity/brain/3fe55df8-ed97-4810-bfb2-96fd29ec6854/index.html)
- Main container for `reading-pane` (left/top) and `question-pane` (right/bottom).
- Header with **Timer** (fixed position).
- Footer with Navigation controls.

#### [NEW] [style.css](file:///C:/Users/erlan/.gemini/antigravity/brain/3fe55df8-ed97-4810-bfb2-96fd29ec6854/style.css)
- Clean, academic but modern look.
- Split-screen layout for Desktop (Reading left 50%, Questions right 50%).
- Typography: Serif for reading text (easier to read long form), Sans-serif for UI.
- "Premium" feel: Soft shadows, smooth transitions between questions.

#### [NEW] [script.js](file:///C:/Users/erlan/.gemini/antigravity/brain/3fe55df8-ed97-4810-bfb2-96fd29ec6854/script.js)
- State management:
  - `currentSectionIndex`
  - `currentQuestionIndex`
  - `userAnswers` (Map/Object)
  - `timeLeft`
- **Timer Logic**: Decrements every second. Redirects to results if 0.
- **Navigation Logic**: 
  - `nextQuestion()`: Checks if current q has value. If yes, ++index.
  - `finishSection()`: Triggered after last question of section. Shows "Section Result" modal/view.

#### [NEW] [data.js](file:///C:/Users/erlan/.gemini/antigravity/brain/3fe55df8-ed97-4810-bfb2-96fd29ec6854/data.js)
- Contains the 4 full passages and 40 questions.

## Verification Plan
### Automated Tests
- None (Visual/Interactive app).

### Manual Verification
1. **Content Check**: Verify Passage 1 text matches the provided image exactly.
2. **Constraint Check**: Try to click "Next" without selecting an option.
3. **Timer Check**: Set timer to 10 seconds and verify it auto-closes.
4. **Scoring**: Verify that the section review shows correct/incorrect count.
