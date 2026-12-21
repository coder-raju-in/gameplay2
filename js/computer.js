
/* ==========================================
   GAMEPLAY2 - COMPUTER PRACTICE ENGINE
   File: js/computer.js
   Updated: Progress + Pause/Resume Fix
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const database = window.GAMEPLAY2_COMPUTER_DATA;

    const $ = id => document.getElementById(id);

    const el = {
        category: $("computerCategory"),
        difficulty: $("computerDifficulty"),
        duration: $("computerDuration"),
        limit: $("computerLimit"),

        start: $("computerStart"),
        pause: $("computerPause"),
        reset: $("computerReset"),
        submit: $("computerSubmit"),
        skip: $("computerSkip"),
        again: $("computerAgain"),

        score: $("computerScore"),
        correct: $("computerCorrect"),
        time: $("computerTime"),
        number: $("computerQuestionNumber"),

        question: $("computerQuestion"),
        options: $("computerOptions"),
        message: $("computerMessage"),

        result: $("computerResult"),
        finalScore: $("computerFinalScore"),
        resultMessage: $("computerResultMessage")
    };

    const STORAGE_KEY = "gameplay2-computer-progress-v1";

    let questions = [];
    let currentIndex = 0;

    let score = 0;
    let correct = 0;
    let wrong = 0;

    let bestScore = 0;
    let timeLeft = 60;

    let timer = null;
    let nextQuestionTimer = null;

    let selectedAnswer = "";

    let running = false;
    let paused = false;
    let completed = false;
    let answerLocked = false;

    // Pending question transition
    let nextRemaining = 750;
    let nextStartedAt = 0;

    // ==================================
    // DATABASE CHECK
    // ==================================

    if (!database || !database.valid) {

        if (el.question) {
            el.question.textContent =
                "Question database could not load.";
        }

        if (el.message) {
            el.message.textContent =
                "Please check computer-data.js and refresh the page.";
        }

        console.error("Computer Practice database missing.");
        return;
    }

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
            }

            if (type === "wrong") {
                window.GAMEPLAY2.playTone(220, 0.15);
            }

            if (type === "finish") {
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

                // Keep older field names for compatibility.
                correct: correct,
                wrong: wrong,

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
                "Could not save Computer Practice progress.",
                error
            );

        }

    }

    // ==================================
    // DISPLAY
    // ==================================

    function updateStats() {

        el.score.textContent = score;
        el.correct.textContent = correct;
        el.time.textContent = timeLeft;

        el.number.textContent = questions.length
            ? `Question: ${Math.min(currentIndex + 1, questions.length)} / ${questions.length}`
            : "Question: 0 / 0";

    }

    function showMessage(message, type = "") {

        el.message.textContent = message;

        el.message.className = "computer-message";

        if (type) {
            el.message.classList.add(type);
        }

    }

    // ==================================
    // TIMER
    // ==================================

    function stopTimer() {

        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }

    }

    function startTimer() {

        stopTimer();

        timer = setInterval(() => {

            if (!running || paused || completed) return;

            timeLeft--;

            updateStats();

            if (timeLeft <= 0) {
                finishGame("time");
            }

        }, 1000);

    }

    // ==================================
    // QUESTION TRANSITION
    // ==================================

    function clearNextQuestionTimer() {

        if (nextQuestionTimer !== null) {
            clearTimeout(nextQuestionTimer);
            nextQuestionTimer = null;
        }

        nextStartedAt = 0;

    }

    function moveToNextQuestion() {

        clearNextQuestionTimer();

        if (!running || paused || completed) return;

        if (currentIndex >= questions.length) {
            finishGame("completed");
        } else {
            showQuestion();
        }

    }

    function scheduleNextQuestion() {

        clearNextQuestionTimer();

        if (!running || paused || completed) return;

        nextRemaining = 750;
        nextStartedAt = Date.now();

        nextQuestionTimer = setTimeout(() => {

            nextQuestionTimer = null;
            nextStartedAt = 0;

            currentIndex++;

            moveToNextQuestion();

        }, nextRemaining);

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
        answerLocked = false;

        el.question.textContent = item.question;
        el.options.innerHTML = "";

        item.options.forEach(option => {

            const label = document.createElement("label");

            label.className = "computer-option";

            const input = document.createElement("input");

            input.type = "radio";
            input.name = "computerAnswer";
            input.value = option;

            const text = document.createElement("span");

            text.textContent = option;

            input.addEventListener("change", () => {

                if (!running || paused || answerLocked) return;

                selectedAnswer = option;

                el.options
                    .querySelectorAll(".computer-option")
                    .forEach(item => {
                        item.classList.remove("selected");
                    });

                label.classList.add("selected");

            });

            label.appendChild(input);
            label.appendChild(text);

            el.options.appendChild(label);

        });

        el.submit.disabled = false;
        el.skip.disabled = false;

        updateStats();

        showMessage("Choose the correct answer.");

    }

    // ==================================
    // SUBMIT ANSWER
    // ==================================

    function submitAnswer() {

        if (!running || paused || completed || answerLocked) {
            return;
        }

        if (!selectedAnswer) {

            showMessage(
                "Please select an answer first.",
                "error"
            );

            return;

        }

        answerLocked = true;

        const item = questions[currentIndex];

        if (selectedAnswer === item.answer) {

            correct++;

            if (item.difficulty === "easy") {
                score += 10;
            } else if (item.difficulty === "medium") {
                score += 20;
            } else {
                score += 30;
            }

            showMessage(
                "Correct answer! Excellent.",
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

        el.submit.disabled = true;
        el.skip.disabled = true;

        el.options
            .querySelectorAll("input")
            .forEach(input => {
                input.disabled = true;
            });

        updateStats();

        currentIndex++;

        scheduleNextQuestion();

    }

    // ==================================
    // SKIP QUESTION
    // ==================================

    function skipQuestion() {

        if (!running || paused || completed || answerLocked) {
            return;
        }

        wrong++;

        currentIndex++;

        selectedAnswer = "";

        if (currentIndex >= questions.length) {

            finishGame("completed");

        } else {

            showQuestion();

            showMessage(
                "Question skipped.",
                "error"
            );

        }

        updateStats();

    }

    // ==================================
    // START GAME
    // ==================================

    function startGame() {

        stopTimer();
        clearNextQuestionTimer();

        const category = el.category.value;
        const difficulty = el.difficulty.value;

        let selectedQuestions = database.getQuestions(
            category,
            difficulty
        );

        const limit = el.limit.value;

        if (limit !== "all") {

            selectedQuestions = selectedQuestions.slice(
                0,
                Number(limit)
            );

        }

        if (!selectedQuestions.length) {

            showMessage(
                "No questions available.",
                "error"
            );

            return;

        }

        questions = [...selectedQuestions];

        currentIndex = 0;

        score = 0;
        correct = 0;
        wrong = 0;

        timeLeft = Number(el.duration.value) || 60;

        selectedAnswer = "";

        running = true;
        paused = false;
        completed = false;
        answerLocked = false;

        nextRemaining = 750;

        el.result.classList.add("computer-hidden");

        el.pause.disabled = false;
        el.pause.textContent = "Pause";

        el.start.textContent = "Restart Practice";

        el.again.classList.add("computer-hidden");

        el.skip.disabled = false;

        showQuestion();

        startTimer();

    }

    // ==================================
    // PAUSE / RESUME
    // ==================================

    function togglePause() {

        if (!running || completed) return;

        if (!paused) {

            // Preserve pending question transition.
            if (nextQuestionTimer !== null) {

                nextRemaining = Math.max(
                    0,
                    nextRemaining -
                    (Date.now() - nextStartedAt)
                );

                clearNextQuestionTimer();

            }

            paused = true;

            stopTimer();

            el.pause.textContent = "Resume";

            showMessage(
                "Practice paused. Press Resume to continue."
            );

        } else {

            paused = false;

            el.pause.textContent = "Pause";

            showMessage("Practice resumed.");

            startTimer();

            // Resume pending transition.
            if (nextRemaining < 750) {

                nextStartedAt = Date.now();

                nextQuestionTimer = setTimeout(() => {

                    nextQuestionTimer = null;
                    nextStartedAt = 0;

                    moveToNextQuestion();

                }, nextRemaining);

            }

        }

    }

    // ==================================
    // FINISH GAME
    // ==================================

    function finishGame(reason) {

        if (completed) return;

        completed = true;
        running = false;
        paused = false;
        answerLocked = true;

        stopTimer();
        clearNextQuestionTimer();

        if (score > bestScore) {
            bestScore = score;
        }

        saveProgress();

        el.pause.disabled = true;
        el.submit.disabled = true;
        el.skip.disabled = true;

        el.options
            .querySelectorAll("input")
            .forEach(input => {
                input.disabled = true;
            });

        el.finalScore.textContent = score;

        el.result.classList.remove("computer-hidden");

        let message;

        if (reason === "completed") {

            message =
                "Congratulations! All questions in this round are completed.";

        } else {

            message =
                "Time is up! Your practice session has ended.";

        }

        el.resultMessage.textContent =
            `${message} Correct: ${correct} | Wrong: ${wrong}`;

        el.again.classList.remove("computer-hidden");

        showMessage(message, "success");

        playSound("finish");

    }

    // ==================================
    // RESET
    // ==================================

    function resetGame() {

        stopTimer();
        clearNextQuestionTimer();

        running = false;
        paused = false;
        completed = false;
        answerLocked = false;

        questions = [];

        currentIndex = 0;

        score = 0;
        correct = 0;
        wrong = 0;

        selectedAnswer = "";

        timeLeft = Number(el.duration.value) || 60;

        nextRemaining = 750;

        el.question.textContent =
            "Select your settings and press Start Practice.";

        el.options.innerHTML = "";

        el.result.classList.add("computer-hidden");
        el.again.classList.add("computer-hidden");

        el.pause.disabled = true;
        el.pause.textContent = "Pause";

        el.submit.disabled = true;
        el.skip.disabled = true;

        el.start.textContent = "Start Practice";

        updateStats();

        showMessage("Ready to learn computer skills!");

    }

    // ==================================
    // EVENTS
    // ==================================

    el.start.addEventListener("click", startGame);

    el.pause.addEventListener("click", togglePause);

    el.reset.addEventListener("click", resetGame);

    el.submit.addEventListener("click", submitAnswer);

    el.skip.addEventListener("click", skipQuestion);

    el.again.addEventListener("click", startGame);

    // ==================================
    // INITIALIZE
    // ==================================

    loadProgress();

    resetGame();

    console.info(
        "Computer Practice ready:",
        database.totalQuestions,
        "questions loaded."
    );

});
