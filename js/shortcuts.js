
/* ==========================================
   GAMEPLAY2 - SHORTCUT MASTER
   File: js/shortcuts.js
   Uses: shortcuts-data.js
   Updated: Progress + Pause/Resume Fix
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const database = window.GAMEPLAY2_SHORTCUT_DATA;

    const $ = id => document.getElementById(id);

    const elements = {
        category: $("shortcutCategory"),
        difficulty: $("shortcutDifficulty"),
        duration: $("shortcutDuration"),

        start: $("startShortcut"),
        reset: $("resetShortcut"),
        pause: $("pauseShortcut"),
        skip: $("skipShortcut"),
        submit: $("submitShortcut"),
        playAgain: $("playAgainShortcut"),

        score: $("shortcutScore"),
        correct: $("shortcutCorrect"),
        wrong: $("shortcutWrong"),
        time: $("shortcutTime"),
        best: $("shortcutBest"),
        number: $("shortcutQuestionNumber"),

        status: $("shortcutStatus"),
        question: $("shortcutQuestion"),
        hint: $("shortcutHint"),
        options: $("shortcutOptions"),
        message: $("shortcutMessage"),

        result: $("shortcutResult"),
        finalScore: $("shortcutFinalScore"),
        resultMessage: $("shortcutResultMessage")
    };

    if (!database || !database.valid) {
        console.error("Shortcut Master question database not loaded.");

        if (elements.message) {
            elements.message.textContent =
                "Question database could not load. Please refresh the page.";
        }

        return;
    }

    const STORAGE_KEY = "gameplay2-shortcut-progress-v2";

    let questions = [];
    let currentIndex = 0;
    let selectedAnswer = "";

    let score = 0;
    let correct = 0;
    let wrong = 0;

    let timeLeft = 60;
    let timer = null;

    let running = false;
    let paused = false;
    let completed = false;

    let bestScore = 0;

    // Pending question transition
    let advanceTimer = null;
    let advanceRemaining = 700;
    let advanceStartedAt = 0;

    // ==================================
    // SOUND
    // ==================================

    function playSound(type) {

        if (
            window.GAMEPLAY2 &&
            typeof window.GAMEPLAY2.playTone === "function"
        ) {

            if (type === "correct") {
                window.GAMEPLAY2.playTone(660, 0.12);

            } else if (type === "wrong") {
                window.GAMEPLAY2.playTone(220, 0.15);

            } else if (type === "finish") {
                window.GAMEPLAY2.playTone(880, 0.2);
            }

        }

    }

    // ==================================
    // STORAGE
    // ==================================

    function getSavedProgress() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "{}"
            );

            return saved && typeof saved === "object"
                ? saved
                : {};

        } catch (error) {

            return {};

        }

    }

    function loadProgress() {

        const saved = getSavedProgress();

        bestScore = Number(saved.bestScore) || 0;

        updateBest();

    }

    function saveProgress() {

        try {

            const saved = getSavedProgress();

            const gamesPlayed =
                (Number(saved.gamesPlayed) ||
                Number(saved.sessions) || 0) + 1;

            const updated = {
                ...saved,

                bestScore: Math.max(
                    Number(saved.bestScore) || 0,
                    score
                ),

                lastScore: score,
                lastCorrect: correct,
                lastWrong: wrong,

                gamesPlayed: gamesPlayed,
                sessions: gamesPlayed,

                lastPlayed: new Date().toISOString()
            };

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updated)
            );

            bestScore = updated.bestScore;

        } catch (error) {

            console.warn(
                "Could not save Shortcut Master progress.",
                error
            );

        }

    }

    // ==================================
    // DISPLAY
    // ==================================

    function updateStats() {

        if (elements.score) {
            elements.score.textContent = score;
        }

        if (elements.correct) {
            elements.correct.textContent = correct;
        }

        if (elements.wrong) {
            elements.wrong.textContent = wrong;
        }

        if (elements.number) {

            elements.number.textContent =
                questions.length
                    ? `${Math.min(currentIndex + 1, questions.length)} / ${questions.length}`
                    : "0 / 0";

        }

        updateTime();

    }

    function updateTime() {

        if (elements.time) {
            elements.time.textContent = `${timeLeft}s`;
        }

    }

    function updateBest() {

        if (elements.best) {
            elements.best.textContent = bestScore;
        }

    }

    function showMessage(text, type = "") {

        if (!elements.message) return;

        elements.message.textContent = text;
        elements.message.className = "shortcut-message";

        if (type) {
            elements.message.classList.add(type);
        }

    }

    function setStatus(text) {

        if (elements.status) {
            elements.status.textContent = text;
        }

    }

    // ==================================
    // QUESTION DISPLAY
    // ==================================

    function showQuestion() {

        if (!running || paused || completed) return;

        if (currentIndex >= questions.length) {
            finishGame("completed");
            return;
        }

        const item = questions[currentIndex];

        selectedAnswer = "";

        if (elements.question) {
            elements.question.textContent = item.question;
        }

        if (elements.hint) {

            elements.hint.textContent =
                `Category: ${item.category.toUpperCase()} | Difficulty: ${item.difficulty.toUpperCase()}`;

        }

        if (elements.options) {

            elements.options.innerHTML = "";

            item.options.forEach(option => {

                const label = document.createElement("label");
                label.className = "shortcut-option";

                const input = document.createElement("input");

                input.type = "radio";
                input.name = "shortcutAnswer";
                input.value = option;

                const span = document.createElement("span");
                span.textContent = option;

                input.addEventListener("change", () => {

                    if (!running || paused || completed) return;

                    selectedAnswer = option;

                    elements.options
                        .querySelectorAll(".shortcut-option")
                        .forEach(item => {
                            item.classList.remove("selected");
                        });

                    label.classList.add("selected");

                });

                label.appendChild(input);
                label.appendChild(span);

                elements.options.appendChild(label);

            });

        }

        if (elements.submit) {
            elements.submit.disabled = false;
        }

        if (elements.skip) {
            elements.skip.disabled = false;
        }

        updateStats();

        showMessage("Choose the correct answer.");

    }

    // ==================================
    // QUESTION TRANSITION
    // ==================================

    function clearAdvanceTimer() {

        if (advanceTimer !== null) {
            clearTimeout(advanceTimer);
            advanceTimer = null;
        }

        advanceStartedAt = 0;

    }

    function moveToNextQuestion() {

        clearAdvanceTimer();

        if (!running || paused || completed) return;

        if (currentIndex >= questions.length) {
            finishGame("completed");
        } else {
            showQuestion();
        }

    }

    function scheduleNextQuestion() {

        clearAdvanceTimer();

        if (!running || paused || completed) return;

        advanceRemaining = 700;
        advanceStartedAt = Date.now();

        advanceTimer = setTimeout(() => {

            advanceTimer = null;
            advanceStartedAt = 0;

            moveToNextQuestion();

        }, advanceRemaining);

    }

    // ==================================
    // ANSWER CHECK
    // ==================================

    function submitAnswer() {

        if (!running || paused || completed) return;

        if (!selectedAnswer) {

            showMessage(
                "Please select an answer first.",
                "warning"
            );

            return;

        }

        const item = questions[currentIndex];

        if (selectedAnswer === item.answer) {

            correct++;

            score +=
                item.difficulty === "easy" ? 10 :
                item.difficulty === "medium" ? 20 : 30;

            showMessage(
                "Correct answer! Well done.",
                "success"
            );

            playSound("correct");

        } else {

            wrong++;

            showMessage(
                `Incorrect. Correct answer: ${item.answer}`,
                "error"
            );

            playSound("wrong");

        }

        if (elements.submit) {
            elements.submit.disabled = true;
        }

        if (elements.skip) {
            elements.skip.disabled = true;
        }

        if (elements.options) {

            elements.options
                .querySelectorAll("input")
                .forEach(input => {
                    input.disabled = true;
                });

        }

        currentIndex++;

        updateStats();

        scheduleNextQuestion();

    }

    // ==================================
    // TIMER
    // ==================================

    function startTimer() {

        stopTimer();

        timer = setInterval(() => {

            if (!running || paused || completed) return;

            timeLeft--;

            updateTime();

            if (timeLeft <= 0) {
                finishGame("time");
            }

        }, 1000);

    }

    function stopTimer() {

        if (timer !== null) {

            clearInterval(timer);
            timer = null;

        }

    }

    // ==================================
    // START GAME
    // ==================================

    function startGame() {

        stopTimer();
        clearAdvanceTimer();

        const category =
            elements.category?.value || "all";

        const difficulty =
            elements.difficulty?.value || "all";

        const selectedQuestions = database.getQuestions(
            category,
            difficulty
        );

        if (!selectedQuestions.length) {

            showMessage(
                "No questions available for this selection.",
                "error"
            );

            return;

        }

        questions = [...selectedQuestions];

        currentIndex = 0;
        selectedAnswer = "";

        score = 0;
        correct = 0;
        wrong = 0;

        timeLeft =
            Number(elements.duration?.value) || 60;

        running = true;
        paused = false;
        completed = false;

        advanceRemaining = 700;

        if (elements.result) {
            elements.result.hidden = true;
        }

        if (elements.playAgain) {
            elements.playAgain.hidden = true;
        }

        if (elements.pause) {

            elements.pause.disabled = false;
            elements.pause.textContent = "Pause";

        }

        if (elements.skip) {
            elements.skip.disabled = false;
        }

        if (elements.submit) {
            elements.submit.disabled = false;
        }

        if (elements.start) {
            elements.start.textContent = "Restart Game";
        }

        setStatus("Playing");

        showQuestion();

        startTimer();

    }

    // ==================================
    // PAUSE / RESUME
    // ==================================

    function togglePause() {

        if (!running || completed) return;

        if (!paused) {

            // Preserve remaining question-transition time.
            if (advanceTimer !== null) {

                advanceRemaining = Math.max(
                    0,
                    advanceRemaining -
                    (Date.now() - advanceStartedAt)
                );

                clearAdvanceTimer();

            }

            paused = true;

            stopTimer();

            if (elements.pause) {
                elements.pause.textContent = "Resume";
            }

            setStatus("Paused");

            showMessage(
                "Game paused. Press Resume to continue."
            );

        } else {

            paused = false;

            if (elements.pause) {
                elements.pause.textContent = "Pause";
            }

            setStatus("Playing");

            showMessage("Game resumed.");

            startTimer();

            // Resume pending question transition.
            if (advanceRemaining < 700) {

                advanceStartedAt = Date.now();

                advanceTimer = setTimeout(() => {

                    advanceTimer = null;
                    advanceStartedAt = 0;

                    moveToNextQuestion();

                }, advanceRemaining);

            }

        }

    }

    // ==================================
    // SKIP QUESTION
    // ==================================

    function skipQuestion() {

        if (!running || paused || completed) return;

        clearAdvanceTimer();

        wrong++;

        currentIndex++;

        selectedAnswer = "";

        if (currentIndex >= questions.length) {

            finishGame("completed");

        } else {

            showQuestion();

            showMessage(
                "Question skipped.",
                "warning"
            );

        }

        updateStats();

    }

    // ==================================
    // FINISH GAME
    // ==================================

    function finishGame(reason) {

        if (completed) return;

        completed = true;
        running = false;
        paused = false;

        stopTimer();
        clearAdvanceTimer();

        if (score > bestScore) {
            bestScore = score;
        }

        saveProgress();

        updateBest();
        updateStats();

        if (elements.pause) {
            elements.pause.disabled = true;
        }

        if (elements.submit) {
            elements.submit.disabled = true;
        }

        if (elements.skip) {
            elements.skip.disabled = true;
        }

        if (elements.options) {

            elements.options
                .querySelectorAll("input")
                .forEach(input => {
                    input.disabled = true;
                });

        }

        if (elements.result) {
            elements.result.hidden = false;
        }

        if (elements.finalScore) {
            elements.finalScore.textContent = score;
        }

        const resultText =
            reason === "completed"
                ? "All questions in this selected set have been completed!"
                : "Time is up! Your game has ended.";

        if (elements.resultMessage) {

            elements.resultMessage.textContent =
                `${resultText} Correct: ${correct} | Wrong: ${wrong}`;

        }

        if (elements.playAgain) {
            elements.playAgain.hidden = false;
        }

        setStatus("Finished");

        showMessage(resultText, "success");

        playSound("finish");

    }

    // ==================================
    // RESET
    // ==================================

    function resetGame() {

        stopTimer();
        clearAdvanceTimer();

        running = false;
        paused = false;
        completed = false;

        questions = [];

        currentIndex = 0;
        selectedAnswer = "";

        score = 0;
        correct = 0;
        wrong = 0;

        timeLeft =
            Number(elements.duration?.value) || 60;

        advanceRemaining = 700;

        if (elements.question) {

            elements.question.textContent =
                "Press Start Game to begin.";

        }

        if (elements.options) {
            elements.options.innerHTML = "";
        }

        if (elements.hint) {
            elements.hint.textContent = "";
        }

        if (elements.result) {
            elements.result.hidden = true;
        }

        if (elements.playAgain) {
            elements.playAgain.hidden = true;
        }

        if (elements.pause) {

            elements.pause.disabled = true;
            elements.pause.textContent = "Pause";

        }

        if (elements.skip) {
            elements.skip.disabled = true;
        }

        if (elements.submit) {
            elements.submit.disabled = true;
        }

        if (elements.start) {
            elements.start.textContent = "Start Game";
        }

        setStatus("Ready");

        updateStats();

        showMessage(
            "Ready to practise your shortcuts!"
        );

    }

    // ==================================
    // EVENTS
    // ==================================

    elements.start?.addEventListener(
        "click",
        startGame
    );

    elements.reset?.addEventListener(
        "click",
        resetGame
    );

    elements.pause?.addEventListener(
        "click",
        togglePause
    );

    elements.skip?.addEventListener(
        "click",
        skipQuestion
    );

    elements.submit?.addEventListener(
        "click",
        submitAnswer
    );

    elements.playAgain?.addEventListener(
        "click",
        startGame
    );

    // ==================================
    // INITIALIZE
    // ==================================

    loadProgress();

    resetGame();

    console.info(
        "Shortcut Master ready:",
        database.totalQuestions,
        "questions loaded."
    );

});
