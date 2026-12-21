
/* =========================================
   GAMEPLAY2 - MAIN QUIZ ENGINE
   File: js/quiz.js
   Total: 2,100 Questions / 10 Subjects
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const $ = id => document.getElementById(id);

    // ---------------------------------------
    // SUBJECT DATABASE
    // ---------------------------------------

    const subjects = {
        general: {
            name: "General Knowledge",
            data: () => window.GAMEPLAY2_QUIZ_GENERAL
        },
        science: {
            name: "Science",
            data: () => window.GAMEPLAY2_QUIZ_SCIENCE
        },
        history: {
            name: "History",
            data: () => window.GAMEPLAY2_QUIZ_HISTORY
        },
        geography: {
            name: "Geography",
            data: () => window.GAMEPLAY2_QUIZ_GEOGRAPHY
        },
        sports: {
            name: "Sports",
            data: () => window.GAMEPLAY2_QUIZ_SPORTS
        },
        technology: {
            name: "Technology",
            data: () => window.GAMEPLAY2_QUIZ_TECHNOLOGY
        },
        space: {
            name: "Space",
            data: () => window.GAMEPLAY2_QUIZ_SPACE
        },
        india: {
            name: "India GK",
            data: () => window.GAMEPLAY2_QUIZ_INDIA
        },
        world: {
            name: "World GK",
            data: () => window.GAMEPLAY2_QUIZ_WORLD
        },
        computer: {
            name: "Computer Quiz",
            data: () => window.GAMEPLAY2_QUIZ_COMPUTER
        }
    };

    const STORAGE_KEY = "GAMEPLAY2_QUIZ_PROGRESS_V1";

    // ---------------------------------------
    // HTML ELEMENTS
    // ---------------------------------------

    const subjectButtons = document.querySelectorAll(".quiz-subject");

    const difficultySelect = $("quizDifficulty");
    const limitSelect = $("quizQuestionLimit");

    const startBtn = $("startQuiz");
    const resetBtn = $("resetQuiz");

    const scoreEl = $("quizScore");
    const correctEl = $("quizCorrect");
    const wrongEl = $("quizWrong");
    const timeEl = $("quizTime");
    const bestEl = $("quizBest");
    const numberEl = $("quizNumber");

    const gameEl = $("quizGame");
    const subjectNameEl = $("quizSubjectName");
    const statusEl = $("quizStatus");
    const progressBar = $("quizProgressBar");

    const questionEl = $("quizQuestion");
    const optionsEl = $("quizOptions");
    const messageEl = $("quizMessage");

    const submitBtn = $("submitQuizAnswer");
    const nextBtn = $("nextQuizQuestion");
    const pauseBtn = $("pauseQuiz");

    const resultEl = $("quizResult");
    const finalScoreEl = $("quizFinalScore");
    const resultMessageEl = $("quizResultMessage");
    const playAgainBtn = $("playAgainQuiz");

    // ---------------------------------------
    // GAME STATE
    // ---------------------------------------

    let selectedSubject = "general";

    let questions = [];
    let roundQuestions = [];

    let currentIndex = 0;
    let selectedAnswer = null;

    let score = 0;
    let correct = 0;
    let wrong = 0;

    let elapsedSeconds = 0;
    let timerInterval = null;

    let isRunning = false;
    let isPaused = false;
    let isAnswered = false;

    // ---------------------------------------
    // STORAGE
    // ---------------------------------------

    function loadProgress() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) {
                return {
                    seen: {},
                    best: {}
                };
            }

            const data = JSON.parse(saved);

            return {
                seen: data.seen || {},
                best: data.best || {}
            };

        } catch (error) {
            console.warn("Quiz storage could not be loaded.", error);

            return {
                seen: {},
                best: {}
            };
        }
    }

    let progress = loadProgress();

    function saveProgress() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(progress)
            );
        } catch (error) {
            console.warn("Quiz progress could not be saved.", error);
        }
    }

    function getSeenIds() {
        return progress.seen[selectedSubject] || [];
    }

    function setSeenIds(ids) {
        progress.seen[selectedSubject] = ids;
        saveProgress();
    }

    // ---------------------------------------
    // SHUFFLE
    // ---------------------------------------

    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    // ---------------------------------------
    // SUBJECT DATA
    // ---------------------------------------

    function getSubjectQuestions() {
        const subject = subjects[selectedSubject];

        if (!subject) return [];

        const data = subject.data();

        if (!Array.isArray(data)) {
            console.error(
                "Quiz data not found:",
                selectedSubject
            );

            return [];
        }

        return data;
    }

    // ---------------------------------------
    // BEST SCORE
    // ---------------------------------------

    function updateBestScore() {
        const best = progress.best[selectedSubject] || 0;

        bestEl.textContent = best;
    }

    // ---------------------------------------
    // DISPLAY STATS
    // ---------------------------------------

    function updateStats() {
        scoreEl.textContent = score;
        correctEl.textContent = correct;
        wrongEl.textContent = wrong;

        numberEl.textContent =
            currentIndex + "/" + roundQuestions.length;

        timeEl.textContent = formatTime(elapsedSeconds);

        updateBestScore();
    }

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remaining = seconds % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(remaining).padStart(2, "0")
        );
    }

    // ---------------------------------------
    // TIMER
    // ---------------------------------------

    function startTimer() {
        stopTimer();

        timerInterval = setInterval(() => {
            if (!isRunning || isPaused) return;

            elapsedSeconds++;

            timeEl.textContent = formatTime(elapsedSeconds);

        }, 1000);
    }

    function stopTimer() {
        if (timerInterval !== null) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    // ---------------------------------------
    // SUBJECT SELECTION
    // ---------------------------------------

    subjectButtons.forEach(button => {
        button.addEventListener("click", () => {

            if (isRunning && !confirm(
                "Current quiz will be stopped. Change subject?"
            )) {
                return;
            }

            stopTimer();

            isRunning = false;
            isPaused = false;

            selectedSubject = button.dataset.subject;

            subjectButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            subjectNameEl.textContent =
                subjects[selectedSubject].name;

            resetRoundDisplay();
            updateBestScore();
        });
    });

    // ---------------------------------------
    // RESET DISPLAY
    // ---------------------------------------

    function resetRoundDisplay() {
        score = 0;
        correct = 0;
        wrong = 0;

        currentIndex = 0;
        elapsedSeconds = 0;

        roundQuestions = [];
        selectedAnswer = null;

        isAnswered = false;
        isPaused = false;
        isRunning = false;

        gameEl.hidden = true;
        resultEl.hidden = true;

        progressBar.style.width = "0%";

        statusEl.textContent = "Ready";
        messageEl.textContent = "Select your answer.";

        pauseBtn.textContent = "Pause";
        submitBtn.disabled = false;
        nextBtn.disabled = true;

        updateStats();
    }

    // ---------------------------------------
    // START QUIZ
    // ---------------------------------------

    function startQuiz() {

        stopTimer();

        questions = getSubjectQuestions();

        if (questions.length === 0) {
            alert(
                "Quiz questions could not be loaded. Check the subject data file."
            );
            return;
        }

        const difficulty = difficultySelect.value;
        const limit = Number(limitSelect.value);

        let seenIds = getSeenIds();

        // Questions not attempted in this subject cycle.
        let unseen = questions.filter(question => {
            return !seenIds.includes(question.id);
        });

        // If every question in the subject has been attempted,
        // begin a new cycle.
        if (unseen.length === 0) {
            seenIds = [];
            setSeenIds([]);

            unseen = [...questions];
        }

        // Apply difficulty filter.
        let available = unseen.filter(question => {
            return (
                difficulty === "all" ||
                question.difficulty === difficulty
            );
        });

        if (available.length === 0) {
            alert(
                "No new questions are available for this difficulty. " +
                "Choose All Levels to continue."
            );
            return;
        }

        roundQuestions = shuffle(available).slice(0, limit);

        currentIndex = 0;

        score = 0;
        correct = 0;
        wrong = 0;

        elapsedSeconds = 0;

        selectedAnswer = null;

        isRunning = true;
        isPaused = false;
        isAnswered = false;

        resultEl.hidden = true;
        gameEl.hidden = false;

        subjectNameEl.textContent =
            subjects[selectedSubject].name;

        statusEl.textContent = "Playing";

        pauseBtn.textContent = "Pause";

        updateStats();

        startTimer();

        showQuestion();
    }

    // ---------------------------------------
    // SHOW QUESTION
    // ---------------------------------------

    function showQuestion() {

        if (currentIndex >= roundQuestions.length) {
            finishQuiz();
            return;
        }

        const question = roundQuestions[currentIndex];

        selectedAnswer = null;
        isAnswered = false;

        questionEl.textContent = question.question;

        messageEl.textContent = "Select your answer.";

        submitBtn.disabled = false;
        nextBtn.disabled = true;

        optionsEl.innerHTML = "";

        const choices = shuffle(question.options);

        choices.forEach((option, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-option";

            button.textContent =
                String.fromCharCode(65 + index) + ". " + option;

            button.addEventListener("click", () => {

                if (!isRunning || isPaused || isAnswered) {
                    return;
                }

                selectedAnswer = option;

                optionsEl.querySelectorAll(".quiz-option")
                    .forEach(item => {
                        item.classList.remove("selected");
                    });

                button.classList.add("selected");

            });

            optionsEl.appendChild(button);
        });

        progressBar.style.width =
            (currentIndex / roundQuestions.length * 100) + "%";

        updateStats();
    }

    // ---------------------------------------
    // SUBMIT ANSWER
    // ---------------------------------------

    submitBtn.addEventListener("click", () => {

        if (!isRunning || isPaused || isAnswered) return;

        if (selectedAnswer === null) {
            messageEl.textContent = "Please select an answer first.";
            return;
        }

        const question = roundQuestions[currentIndex];

        isAnswered = true;

        const buttons = optionsEl.querySelectorAll(".quiz-option");

        buttons.forEach(button => {

            const optionText = button.textContent
                .replace(/^[A-D]\.\s*/, "");

            button.disabled = true;

            if (optionText === question.answer) {
                button.style.borderColor = "#16c784";
                button.style.background = "#123b32";
            }

            if (
                optionText === selectedAnswer &&
                selectedAnswer !== question.answer
            ) {
                button.style.borderColor = "#ff6262";
                button.style.background = "#47242b";
            }
        });

        if (selectedAnswer === question.answer) {

            correct++;
            score += 10;

            messageEl.textContent = "Correct! +10 points";

        } else {

            wrong++;

            messageEl.textContent =
                "Incorrect! Correct answer: " + question.answer;
        }

        // Record this question as attempted.
        const seenIds = getSeenIds();

        if (!seenIds.includes(question.id)) {
            seenIds.push(question.id);
            setSeenIds(seenIds);
        }

        submitBtn.disabled = true;
        nextBtn.disabled = false;

        updateStats();
    });

    // ---------------------------------------
    // NEXT QUESTION
    // ---------------------------------------

    nextBtn.addEventListener("click", () => {

        if (!isRunning || isPaused || !isAnswered) return;

        currentIndex++;

        if (currentIndex >= roundQuestions.length) {
            finishQuiz();
            return;
        }

        showQuestion();
    });

    // ---------------------------------------
    // PAUSE / RESUME
    // ---------------------------------------

    pauseBtn.addEventListener("click", () => {

        if (!isRunning) return;

        isPaused = !isPaused;

        if (isPaused) {

            statusEl.textContent = "Paused";
            pauseBtn.textContent = "Resume";

            submitBtn.disabled = true;
            nextBtn.disabled = true;

            optionsEl.querySelectorAll("button")
                .forEach(button => {
                    button.disabled = true;
                });

            messageEl.textContent = "Quiz paused.";

        } else {

            statusEl.textContent = "Playing";
            pauseBtn.textContent = "Pause";

            if (!isAnswered) {
                submitBtn.disabled = false;

                optionsEl.querySelectorAll("button")
                    .forEach(button => {
                        button.disabled = false;
                    });
            } else {
                nextBtn.disabled = false;
            }

            messageEl.textContent = isAnswered
                ? "Answer submitted. Continue to the next question."
                : "Select your answer.";
        }
    });

    // ---------------------------------------
    // FINISH QUIZ
    // ---------------------------------------

    function finishQuiz() {

        stopTimer();

        isRunning = false;
        isPaused = false;

        statusEl.textContent = "Completed";

        progressBar.style.width = "100%";

        const previousBest =
            progress.best[selectedSubject] || 0;

        if (score > previousBest) {
            progress.best[selectedSubject] = score;
            saveProgress();
        }

        finalScoreEl.textContent = score;

        const percentage = roundQuestions.length
            ? Math.round(
                correct / roundQuestions.length * 100
            )
            : 0;

        if (percentage === 100) {
            resultMessageEl.textContent =
                "Excellent! Perfect score!";
        } else if (percentage >= 70) {
            resultMessageEl.textContent =
                "Great work! You did very well.";
        } else if (percentage >= 40) {
            resultMessageEl.textContent =
                "Good effort! Keep learning and practising.";
        } else {
            resultMessageEl.textContent =
                "Keep practising. You can improve!";
        }

        resultEl.hidden = false;

        updateStats();

        gameEl.hidden = false;

        resultEl.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // ---------------------------------------
    // RESET BUTTON
    // ---------------------------------------

    resetBtn.addEventListener("click", () => {

        if (
            isRunning &&
            !confirm("Are you sure you want to reset this quiz round?")
        ) {
            return;
        }

        stopTimer();

        resetRoundDisplay();
    });

    // ---------------------------------------
    // PLAY AGAIN
    // ---------------------------------------

    playAgainBtn.addEventListener("click", () => {

        resultEl.hidden = true;

        startQuiz();
    });

    // ---------------------------------------
    // START BUTTON
    // ---------------------------------------

    startBtn.addEventListener("click", () => {
        startQuiz();
    });

    // ---------------------------------------
    // INITIALIZE
    // ---------------------------------------

    subjectNameEl.textContent =
        subjects[selectedSubject].name;

    updateStats();

    console.log("Gameplay2 Quiz Engine Loaded");

    console.log(
        "Available Subjects:",
        Object.keys(subjects).length
    );

});
