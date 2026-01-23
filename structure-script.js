// Global State
let currentState = {
    questionIndex: 0,
    answers: {}, // { questionId: selectedOptionIndex }
    timer: 40 * 60, // 40 minutes in seconds
    timerInterval: null,
    isTestActive: false
};

// DOM Elements
const elements = {
    startModal: document.getElementById('start-modal'),
    startBtn: document.getElementById('start-test-btn'),
    timerDisplay: document.getElementById('timer-display'),
    sectionIndicator: document.getElementById('section-indicator'),
    questionContainer: document.getElementById('question-container'),
    qNumDisplay: document.getElementById('current-q-num'),
    questionText: document.getElementById('question-text'),
    questionImageContainer: document.getElementById('question-image-container'),
    questionImage: document.getElementById('question-image'),
    optionsContainer: document.getElementById('options-container'),
    nextBtn: document.getElementById('next-btn'),
    finishTestBtn: document.getElementById('finish-test-btn'),
    statusMsg: document.getElementById('status-msg'),
    progressBar: document.getElementById('progress-bar'),
    questionPane: document.getElementById('question-pane'),
    testCompleteView: document.getElementById('test-complete-view'),
    finalScoreDisplay: document.getElementById('final-score-display'),
    finalMessage: document.getElementById('final-message'),
    resultsList: document.getElementById('results-list')
};

// --- Initialization ---
elements.startBtn.addEventListener('click', startTest);
elements.nextBtn.addEventListener('click', nextQuestion);
elements.finishTestBtn.addEventListener('click', finishTest);

function startTest() {
    elements.startModal.classList.add('hidden');
    currentState.isTestActive = true;
    startTimer();
    loadQuestion();
}

// --- Timer Logic ---
function startTimer() {
    clearInterval(currentState.timerInterval);
    currentState.timerInterval = setInterval(() => {
        if (currentState.timer <= 0) {
            endTest(true);
            return;
        }
        currentState.timer--;
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(currentState.timer / 60);
    const seconds = currentState.timer % 60;
    elements.timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    if (currentState.timer < 300) { // Red warning < 5 mins
        elements.timerDisplay.style.color = '#c0392b';
    }
}

// --- Rendering ---
function loadQuestion() {
    const question = structureData[currentState.questionIndex];

    // Update Question UI
    elements.sectionIndicator.textContent = `Question ${currentState.questionIndex + 1} of 40`;
    elements.qNumDisplay.textContent = currentState.questionIndex + 1;

    // Check if it's an error identification question
    if (question.type === 'error') {
        // Format text with underlined parts
        let formattedText = question.text;
        question.parts.forEach(part => {
            formattedText = formattedText.replace(part.text, `<u><strong>${part.text}</strong></u>`);
        });
        elements.questionText.innerHTML = formattedText;

        // Add instruction
        const instruction = document.createElement('p');
        instruction.style.fontSize = '0.9rem';
        instruction.style.color = '#666';
        instruction.style.marginTop = '0.5rem';
        instruction.textContent = 'Select one:';
        elements.questionText.appendChild(instruction);
    } else {
        elements.questionText.textContent = question.text;
    }

    // Render Options
    elements.optionsContainer.innerHTML = '';
    question.options.forEach((opt, idx) => {
        const div = document.createElement('div');
        div.className = 'option-item';
        div.onclick = () => selectOption(idx);

        div.innerHTML = `
            <div class="option-circle"></div>
            <span class="option-text">${opt}</span>
        `;

        // Check if already answered
        if (getSavedAnswer() === idx) {
            div.classList.add('selected');
        }

        elements.optionsContainer.appendChild(div);
    });



    // Progress Bar
    const totalQs = structureData.length;
    elements.progressBar.style.width = `${(currentState.questionIndex / totalQs) * 100}%`;

    // Button Logic
    const isLastQuestion = currentState.questionIndex === structureData.length - 1;
    if (isLastQuestion) {
        elements.nextBtn.classList.add('hidden');
        elements.finishTestBtn.classList.remove('hidden');
    } else {
        elements.nextBtn.classList.remove('hidden');
        elements.finishTestBtn.classList.add('hidden');
    }

    // Disable Next/Finish until answered
    const hasAnswer = getSavedAnswer() !== undefined;
    elements.nextBtn.disabled = !hasAnswer;
    elements.finishTestBtn.disabled = !hasAnswer;

    if (!hasAnswer) {
        elements.statusMsg.textContent = "Please select an answer to continue.";
    } else {
        elements.statusMsg.textContent = "";
    }
}

// --- Interaction ---
function selectOption(index) {
    if (!currentState.isTestActive) return;

    // DOM update
    const options = document.querySelectorAll('.option-item');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');

    // State update
    const qId = structureData[currentState.questionIndex].id;
    currentState.answers[qId] = index;

    // Enable Buttons
    elements.nextBtn.disabled = false;
    elements.finishTestBtn.disabled = false;
    elements.statusMsg.textContent = "";
}

function getSavedAnswer() {
    const qId = structureData[currentState.questionIndex].id;
    return currentState.answers[qId];
}

function nextQuestion() {
    currentState.questionIndex++;
    loadQuestion();
}

function finishTest() {
    endTest(false);
}

function endTest(timeUp) {
    currentState.isTestActive = false;
    clearInterval(currentState.timerInterval);

    // Hide question container and show results
    elements.questionContainer.classList.add('hidden');
    elements.testCompleteView.classList.remove('hidden');

    // Calculate Total Score
    let totalScore = 0;
    let resultsHTML = '';

    structureData.forEach((question, idx) => {
        const userAnswer = currentState.answers[question.id];
        const isCorrect = userAnswer === question.correctAnswer;
        if (isCorrect) totalScore++;

        // Build detailed results
        const tag = isCorrect ? 'tag-correct' : 'tag-incorrect';
        const statusText = isCorrect ? 'CORRECT' : 'INCORRECT';

        resultsHTML += `
            <div class="summary-item expanded">
                <div class="summary-q-header">
                    <span class="q-tag ${tag}">${statusText}</span>
                    <span class="summary-q-text">Question ${idx + 1}</span>
                </div>
                <p style="margin: 0.5rem 0; color: #555;">${question.text}</p>
                <div class="review-options">
                    ${question.options.map((opt, optIdx) => {
            let optClass = 'review-option';
            if (optIdx === question.correctAnswer) {
                optClass += ' correct-answer';
            }
            if (userAnswer === optIdx && !isCorrect) {
                optClass += ' user-selected-wrong';
            }
            if (userAnswer === optIdx && isCorrect) {
                optClass += ' user-selected-correct';
            }
            return `<div class="${optClass}">${opt}</div>`;
        }).join('')}
                </div>
            </div>
        `;
    });

    elements.resultsList.innerHTML = resultsHTML;
    elements.finalScoreDisplay.textContent = `${totalScore} / 40`;

    if (timeUp) {
        elements.finalMessage.textContent = "Time is up! Here are your results.";
    } else {
        elements.finalMessage.textContent = "Congratulations! You completed the test.";
    }

    // Scroll to top
    elements.questionPane.scrollTop = 0;
}
