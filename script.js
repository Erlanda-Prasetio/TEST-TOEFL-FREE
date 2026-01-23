// Global State
let currentState = {
    sectionIndex: 0,
    questionIndex: 0,
    answers: {}, // { sectionId: { questionId: selectedOptionIndex } }
    timer: 50 * 60, // 50 minutes in seconds
    timerInterval: null,
    isTestActive: false
};

// DOM Elements
const elements = {
    sectionSelectionModal: document.getElementById('section-selection-modal'),
    selectReadingBtn: document.getElementById('select-reading-btn'),
    selectStructureBtn: document.getElementById('select-structure-btn'),
    startModal: document.getElementById('start-modal'),
    startBtn: document.getElementById('start-test-btn'),
    timerDisplay: document.getElementById('timer-display'),
    sectionIndicator: document.getElementById('section-indicator'),
    passageTitle: document.getElementById('passage-title'),
    passageContent: document.getElementById('passage-content'),
    questionContainer: document.getElementById('question-container'),
    qNumDisplay: document.getElementById('current-q-num'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    nextBtn: document.getElementById('next-btn'),
    finishSectionBtn: document.getElementById('finish-section-btn'),
    statusMsg: document.getElementById('status-msg'),
    progressBar: document.getElementById('progress-bar'),
    questionPane: document.getElementById('question-pane'),
    sectionSummaryView: document.getElementById('section-summary-view'),
    summaryList: document.getElementById('summary-list'),
    nextSectionBtn: document.getElementById('next-section-btn'),
    testCompleteView: document.getElementById('test-complete-view'),
    finalScoreDisplay: document.getElementById('final-score-display'),
    finalMessage: document.getElementById('final-message')
};

// --- Initialization ---
elements.selectReadingBtn.addEventListener('click', selectReading);
elements.selectStructureBtn.addEventListener('click', selectStructure);
elements.startBtn.addEventListener('click', startTest);
elements.nextBtn.addEventListener('click', nextQuestion);
elements.finishSectionBtn.addEventListener('click', finishSection);
elements.nextSectionBtn.addEventListener('click', startNextSection);

function selectReading() {
    elements.sectionSelectionModal.classList.add('hidden');
    elements.startModal.classList.remove('hidden');
}

function selectStructure() {
    window.location.href = 'structure.html';
}


function startTest() {
    elements.startModal.classList.add('hidden');
    currentState.isTestActive = true;
    startTimer();
    loadSection(0);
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
function loadSection(index) {
    currentState.sectionIndex = index;
    currentState.questionIndex = 0;

    const sectionData = toeflData[index];

    // Update UI
    elements.sectionIndicator.textContent = `Section ${index + 1} of ${toeflData.length}`;
    elements.passageTitle.innerHTML = sectionData.title;
    elements.passageContent.innerHTML = formatPassage(sectionData.passage);

    // Reset Views
    elements.questionContainer.classList.remove('hidden');
    elements.sectionSummaryView.classList.add('hidden');
    elements.finishSectionBtn.classList.add('hidden');
    elements.nextBtn.classList.remove('hidden');

    // Scroll to top
    document.getElementById('reading-pane').scrollTop = 0;

    loadQuestion();
}

function formatPassage(text) {
    // Simple formatting: adds paragraph tags if double newlines
    return text.split('\n\n').map(p => `<p class="passage-para">${p.trim()}</p>`).join('');
}

function loadQuestion() {
    const section = toeflData[currentState.sectionIndex];
    const question = section.questions[currentState.questionIndex];

    // Update Question UI
    elements.qNumDisplay.textContent = currentState.questionIndex + 1;
    elements.questionText.textContent = question.text;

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

        // Check if already answered (though strict flow usually prevents going back, state preservation is good)
        if (getSavedAnswer() === idx) {
            div.classList.add('selected');
        }

        elements.optionsContainer.appendChild(div);
    });

    // Progress Bar
    const totalQs = toeflData.length * 10;
    const currentGlobalQ = (currentState.sectionIndex * 10) + currentState.questionIndex;
    elements.progressBar.style.width = `${(currentGlobalQ / totalQs) * 100}%`;

    // Button Logic
    const isLastQuestion = currentState.questionIndex === section.questions.length - 1;
    if (isLastQuestion) {
        elements.nextBtn.classList.add('hidden');
        elements.finishSectionBtn.classList.remove('hidden');
    } else {
        elements.nextBtn.classList.remove('hidden');
        elements.finishSectionBtn.classList.add('hidden');
    }

    // Disable Next/Finish until answered
    const hasAnswer = getSavedAnswer() !== undefined;
    elements.nextBtn.disabled = !hasAnswer;
    elements.finishSectionBtn.disabled = !hasAnswer;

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
    const sId = toeflData[currentState.sectionIndex].id;
    const qId = toeflData[currentState.sectionIndex].questions[currentState.questionIndex].id;

    if (!currentState.answers[sId]) currentState.answers[sId] = {};
    currentState.answers[sId][qId] = index;

    // Enable Buttons
    elements.nextBtn.disabled = false;
    elements.finishSectionBtn.disabled = false;
    elements.statusMsg.textContent = "";
}

function getSavedAnswer() {
    const sId = toeflData[currentState.sectionIndex].id;
    const qId = toeflData[currentState.sectionIndex].questions[currentState.questionIndex].id;
    return currentState.answers[sId] ? currentState.answers[sId][qId] : undefined;
}

function nextQuestion() {
    currentState.questionIndex++;
    loadQuestion();
}

function finishSection() {
    // Show Summary
    elements.questionContainer.classList.add('hidden');
    elements.sectionSummaryView.classList.remove('hidden');

    const section = toeflData[currentState.sectionIndex];
    const sId = section.id;
    const answers = currentState.answers[sId] || {};

    let correctCount = 0;
    let html = '';

    section.questions.forEach((q, idx) => {
        const userAns = answers[q.id];
        const isCorrect = userAns === q.correctAnswer;
        if (isCorrect) correctCount++;

        html += `
            <div class="summary-item ${isCorrect ? 'correct' : 'incorrect'}">
                <span>Q${idx + 1}</span>
                <span>${isCorrect ? 'Correct' : 'Incorrect'}</span>
                <span>(Answer: ${q.options[q.correctAnswer]})</span>
            </div>
        `;
    });

    html = `<h3>Score: ${correctCount} / 10</h3>` + html;
    elements.summaryList.innerHTML = html;

    // Last section check
    if (currentState.sectionIndex === toeflData.length - 1) {
        elements.nextSectionBtn.textContent = "Finish Test";
        elements.nextSectionBtn.onclick = () => endTest(false);
    }
}

function startNextSection() {
    loadSection(currentState.sectionIndex + 1);
}

function endTest(timeUp) {
    currentState.isTestActive = false;
    clearInterval(currentState.timerInterval);

    elements.appHeader = document.querySelector('header').style.display = 'none'; // Hide header
    elements.questionPane.innerHTML = ''; // Clear pane
    elements.questionPane.appendChild(elements.testCompleteView); // Move view here if not
    elements.readingPane.style.display = 'none'; // Hide reading
    elements.questionPane.style.width = '100%'; // Full width

    const container = document.getElementById('question-pane'); // Re-select to be safe
    // Since we cleared innerHTML, we need to reconstruct or unhide the specific view if it was inside
    // Actually, easier to just manipulate the hidden classes of the main container elements that are static.

    // Let's just use the elements we have references to
    elements.testCompleteView.classList.remove('hidden');
    elements.questionContainer.classList.add('hidden');
    elements.sectionSummaryView.classList.add('hidden');

    // Calculate Total Score
    let totalScore = 0;
    toeflData.forEach(section => {
        const sAnswers = currentState.answers[section.id] || {};
        section.questions.forEach(q => {
            if (sAnswers[q.id] === q.correctAnswer) totalScore++;
        });
    });

    elements.finalScoreDisplay.textContent = `${totalScore} / 40`;
    if (timeUp) {
        elements.finalMessage.textContent = "Time is up! Here is your final score.";
    } else {
        elements.finalMessage.textContent = "Congratulations! You completed the test.";
    }
}
