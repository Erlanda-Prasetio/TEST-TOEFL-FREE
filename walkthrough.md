# Walkthrough - TOEFL Reading App

I have finished building the application. It meets all your requirements:
- **Timer**: 50-minute global countdown.
- **Structure**: 4 Sections (1 extracted, 3 generated).
- **Logic**: Strict sequential answering (cannot proceed without answering).
- **Review**: Answers revealed only after finishing a section.

## Verification Results

### 1. Landing Page
The app starts with a clear instruction screen and strict 50-minute timer.
![Landing Page](landing_page_1767942988723.png)

### 2. Test Interface (Split View)
The reading passage is on the left, and questions are on the right.
- **Question 1**: Extracted from your "Globe Theater" image.
- **Logic Check**: As shown below, the "Next Question" button becomes enabled *only* after selecting an option.
![Answering Question](selected_answer_enabled_next_1767943017491.png)

### 3. Application Flow
- **Start**: Button triggers timer.
- **Navigation**: `Next Question` -> `Finish Section` -> `Section Summary` -> `Next Section`.
- **Completion**: Final score shown at the end.

## How to Run
1. Open the folder in VS Code.
2. Open `index.html` in your browser (or use a simple server like `npx http-server`).
