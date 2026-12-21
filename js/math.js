
/* =========================================
   GAMEPLAY2 - QUICK MATH GAME
   File: js/math.js
   Updated: Progress Dashboard Support
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const modeSelect = $("mathMode");
    const difficultySelect = $("mathDifficulty");
    const durationSelect = $("mathDuration");

    const startBtn = $("startMath");
    const resetBtn = $("resetMath");
    const submitBtn = $("submitMath");
    const pauseBtn = $("pauseMath");
    const nextBtn = $("nextMath");
    const playAgainBtn = $("playAgainMath");

    const questionEl = $("mathQuestion");
    const answerInput = $("mathAnswer");
    const instructionEl = $("mathInstruction");
    const messageEl = $("mathMessage");
    const statusEl = $("mathStatus");
    const questionNumberEl = $("mathQuestionNumber");

    const scoreEl = $("mathScore");
    const correctEl = $("mathCorrect");
    const wrongEl = $("mathWrong");
    const timeEl = $("mathTime");
    const bestEl = $("mathBest");

    const resultEl = $("mathResult");
    const finalScoreEl = $("mathFinalScore");
    const resultMessageEl = $("mathResultMessage");

    const STORAGE_KEY = "gameplay2-math-progress-v1";

    let score = 0;
    let correct = 0;
    let wrong = 0;
    let questionNumber = 0;

    let timeLeft = 60;
    let gameDuration = 60;

    let currentAnswer = 0;

    let timer = null;
    let gameRunning = false;
    let gamePaused = false;
    let gameFinished = false;

    let currentQuestion = null;

    let progress = loadProgress();

    bestEl.textContent = progress.bestScore;

    // -------------------------------------
    // LOAD PROGRESS
    // -------------------------------------

    function loadProgress() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || {};

            return {
                bestScore: Number(saved.bestScore) || 0,
                gamesPlayed: Number(saved.gamesPlayed) || 0,
                totalCorrect: Number(saved.totalCorrect) || 0,

                lastScore: Number(saved.lastScore) || 0,
                lastCorrect: Number(saved.lastCorrect) || 0,
                lastWrong: Number(saved.lastWrong) || 0
            };

        } catch (error) {

            return {
                bestScore: 0,
                gamesPlayed: 0,
                totalCorrect: 0,

                lastScore: 0,
                lastCorrect: 0,
                lastWrong: 0
            };

        }

    }

    // -------------------------------------
    // SAVE PROGRESS
    // -------------------------------------

    function saveProgress() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(progress)
            );

        } catch (error) {

            console.warn(
                "Could not save math progress.",
                error
            );

        }

    }

    // -------------------------------------
    // RANDOM NUMBER
    // -------------------------------------

    function randomNumber(min, max) {

        return Math.floor(
            Math.random() * (max - min + 1)
        ) + min;

    }

    // -------------------------------------
    // DIFFICULTY
    // -------------------------------------

    function getDifficultyRange() {

        const difficulty = difficultySelect.value;

        if (difficulty === "easy") {
            return { min: 1, max: 10 };
        }

        if (difficulty === "medium") {
            return { min: 5, max: 50 };
        }

        return { min: 10, max: 100 };

    }

    // -------------------------------------
    // OPERATION
    // -------------------------------------

    function getOperation() {

        const mode = modeSelect.value;

        if (mode !== "mixed") {
            return mode;
        }

        const operations = [
            "addition",
            "subtraction",
            "multiplication",
            "division"
        ];

        return operations[
            randomNumber(0, operations.length - 1)
        ];

    }

    // -------------------------------------
    // GENERATE QUESTION
    // -------------------------------------

    function generateQuestion() {

        const range = getDifficultyRange();

        let a = randomNumber(range.min, range.max);
        let b = randomNumber(range.min, range.max);

        const operation = getOperation();

        let symbol = "";
        let answer = 0;

        switch (operation) {

            case "addition":

                symbol = "+";
                answer = a + b;
                break;

            case "subtraction":

                if (a < b) {
                    [a, b] = [b, a];
                }

                symbol = "−";
                answer = a - b;
                break;

            case "multiplication":

                if (difficultySelect.value === "easy") {

                    a = randomNumber(1, 10);
                    b = randomNumber(1, 10);

                } else if (difficultySelect.value === "medium") {

                    a = randomNumber(2, 20);
                    b = randomNumber(2, 15);

                } else {

                    a = randomNumber(5, 30);
                    b = randomNumber(5, 25);

                }

                symbol = "×";
                answer = a * b;
                break;

            case "division":

                if (difficultySelect.value === "easy") {

                    b = randomNumber(1, 10);
                    answer = randomNumber(1, 10);

                } else if (difficultySelect.value === "medium") {

                    b = randomNumber(2, 15);
                    answer = randomNumber(2, 20);

                } else {

                    b = randomNumber(5, 25);
                    answer = randomNumber(5, 30);

                }

                a = b * answer;

                symbol = "÷";
                break;

        }

        currentAnswer = answer;

        currentQuestion = {
            a,
            b,
            operation,
            answer
        };

        questionEl.textContent =
            `${a} ${symbol} ${b} = ?`;

        answerInput.value = "";
        answerInput.focus();

        questionNumber++;

        questionNumberEl.textContent =
            `Question: ${questionNumber}`;

        instructionEl.textContent =
            "Enter your answer and submit.";

        messageEl.textContent =
            "Solve the question!";

    }

    // -------------------------------------
    // UPDATE STATS
    // -------------------------------------

    function updateStats() {

        scoreEl.textContent = score;
        correctEl.textContent = correct;
        wrongEl.textContent = wrong;
        timeEl.textContent = timeLeft;
        bestEl.textContent = progress.bestScore;

    }

    // -------------------------------------
    // SOUND
    // -------------------------------------

    function playSound(type) {

        if (
            window.GAMEPLAY2 &&
            typeof window.GAMEPLAY2.playTone === "function"
        ) {

            if (type === "correct") {

                window.GAMEPLAY2.playTone(750, 0.12);

            } else if (type === "wrong") {

                window.GAMEPLAY2.playTone(220, 0.15);

            }

        }

    }

    // -------------------------------------
    // TIMER
    // -------------------------------------

    function startTimer() {

        clearInterval(timer);

        timer = setInterval(() => {

            if (!gameRunning || gamePaused) {
                return;
            }

            timeLeft--;

            updateStats();

            if (timeLeft <= 0) {
                finishGame();
            }

        }, 1000);

    }

    // -------------------------------------
    // START GAME
    // -------------------------------------

    function startGame() {

        clearInterval(timer);

        score = 0;
        correct = 0;
        wrong = 0;
        questionNumber = 0;

        gameDuration = Number(durationSelect.value);
        timeLeft = gameDuration;

        gameRunning = true;
        gamePaused = false;
        gameFinished = false;

        resultEl.hidden = true;

        answerInput.disabled = false;
        submitBtn.disabled = false;
        pauseBtn.disabled = false;
        nextBtn.disabled = false;

        startBtn.disabled = true;

        pauseBtn.textContent = "Pause";

        statusEl.textContent = "Playing";

        updateStats();

        generateQuestion();

        startTimer();

    }

    // -------------------------------------
    // SUBMIT ANSWER
    // -------------------------------------

    function submitAnswer() {

        if (!gameRunning || gamePaused || gameFinished) {
            return;
        }

        const value = answerInput.value.trim();

        if (value === "") {

            messageEl.textContent =
                "Please enter your answer first.";

            return;
        }

        const userAnswer = Number(value);

        if (!Number.isFinite(userAnswer)) {

            messageEl.textContent =
                "Enter a valid number.";

            return;
        }

        if (userAnswer === currentAnswer) {

            correct++;
            score += 10;

            messageEl.textContent =
                "Correct! +10 points";

            playSound("correct");

        } else {

            wrong++;

            messageEl.textContent =
                `Incorrect! Correct answer: ${currentAnswer}`;

            playSound("wrong");

        }

        updateStats();

        generateQuestion();

    }

    // -------------------------------------
    // SKIP QUESTION
    // -------------------------------------

    function skipQuestion() {

        if (!gameRunning || gamePaused || gameFinished) {
            return;
        }

        messageEl.textContent = "Question skipped.";

        generateQuestion();

    }

    // -------------------------------------
    // PAUSE / RESUME
    // -------------------------------------

    function pauseGame() {

        if (!gameRunning || gameFinished) {
            return;
        }

        gamePaused = !gamePaused;

        if (gamePaused) {

            pauseBtn.textContent = "Resume";

            statusEl.textContent = "Paused";

            answerInput.disabled = true;
            submitBtn.disabled = true;
            nextBtn.disabled = true;

            messageEl.textContent = "Game paused.";

        } else {

            pauseBtn.textContent = "Pause";

            statusEl.textContent = "Playing";

            answerInput.disabled = false;
            submitBtn.disabled = false;
            nextBtn.disabled = false;

            messageEl.textContent = "Game resumed.";

            answerInput.focus();

        }

    }

    // -------------------------------------
    // FINISH GAME
    // -------------------------------------

    function finishGame() {

        if (gameFinished) {
            return;
        }

        clearInterval(timer);

        gameRunning = false;
        gamePaused = false;
        gameFinished = true;

        timeLeft = Math.max(0, timeLeft);

        answerInput.disabled = true;
        submitBtn.disabled = true;
        pauseBtn.disabled = true;
        nextBtn.disabled = true;

        startBtn.disabled = false;

        statusEl.textContent = "Completed";

        // Save completed session details
        progress.gamesPlayed++;

        progress.totalCorrect += correct;

        progress.lastScore = score;
        progress.lastCorrect = correct;
        progress.lastWrong = wrong;

        const newRecord = score > progress.bestScore;

        if (newRecord) {
            progress.bestScore = score;
        }

        saveProgress();

        updateStats();

        finalScoreEl.textContent = score;

        resultMessageEl.textContent = newRecord
            ? "Congratulations! You achieved a new best score!"
            : `Correct answers: ${correct} | Wrong answers: ${wrong}`;

        resultEl.hidden = false;

        messageEl.textContent = "Game completed!";

    }

    // -------------------------------------
    // RESET GAME
    // -------------------------------------

    function resetGame() {

        clearInterval(timer);

        score = 0;
        correct = 0;
        wrong = 0;
        questionNumber = 0;

        timeLeft = Number(durationSelect.value);

        gameRunning = false;
        gamePaused = false;
        gameFinished = false;

        answerInput.value = "";
        answerInput.disabled = true;

        submitBtn.disabled = true;
        pauseBtn.disabled = true;
        nextBtn.disabled = true;

        startBtn.disabled = false;

        pauseBtn.textContent = "Pause";

        questionEl.textContent = "?";

        instructionEl.textContent =
            "Select your settings and press Start Game.";

        messageEl.textContent = "Ready to play!";

        statusEl.textContent = "Ready to Play";

        questionNumberEl.textContent = "Question: 0";

        resultEl.hidden = true;

        updateStats();

    }

    // -------------------------------------
    // EVENT LISTENERS
    // -------------------------------------

    startBtn.addEventListener("click", startGame);

    resetBtn.addEventListener("click", resetGame);

    submitBtn.addEventListener("click", submitAnswer);

    pauseBtn.addEventListener("click", pauseGame);

    nextBtn.addEventListener("click", skipQuestion);

    playAgainBtn.addEventListener("click", startGame);

    answerInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            submitAnswer();
        }

    });

    durationSelect.addEventListener("change", () => {

        if (!gameRunning) {

            timeLeft = Number(durationSelect.value);

            updateStats();

        }

    });

    // -------------------------------------
    // INITIAL STATE
    // -------------------------------------

    resetGame();

});
