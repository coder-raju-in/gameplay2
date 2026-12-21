
/* =========================================
   GAMEPLAY2 - MEMORY MATCH
   Complete Game Engine
   Progress Dashboard Integrated
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const board = $("memoryBoard");
    const difficulty = $("memoryDifficulty");

    const startButton = $("memoryStart");
    const restartButton = $("memoryRestart");

    const movesDisplay = $("memoryMoves");
    const matchesDisplay = $("memoryMatches");
    const timeDisplay = $("memoryTime");
    const scoreDisplay = $("memoryScore");
    const message = $("memoryMessage");

    if (!board || !difficulty) return;

    const STORAGE_KEY = "gameplay2-memory-progress-v1";

    const symbols = [
        "🍎", "🚀", "🎮", "🐱",
        "🌟", "⚽", "🎵", "🚗",
        "🌈", "🐼", "🍕", "🎯",
        "🦋", "🌍", "💎", "🔥"
    ];

    let cards = [];
    let selectedCards = [];

    let moves = 0;
    let matches = 0;
    let score = 0;

    let seconds = 0;
    let timer = null;
    let mismatchTimer = null;

    let gameStarted = false;
    let gameFinished = false;
    let locked = false;

    let progress = loadProgress();

    /* =====================================
       STORAGE
    ===================================== */

    function loadProgress() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "{}"
            );

            return {
                bestScore: Number(saved.bestScore) || 0,
                lastScore: Number(saved.lastScore) || 0,

                bestMoves: Number(saved.bestMoves) || 0,
                lastMoves: Number(saved.lastMoves) || 0,

                bestTime: Number(saved.bestTime) || 0,
                lastTime: Number(saved.lastTime) || 0,

                gamesPlayed: Number(saved.gamesPlayed) ||
                    Number(saved.sessions) || 0
            };

        } catch (error) {

            return {
                bestScore: 0,
                lastScore: 0,
                bestMoves: 0,
                lastMoves: 0,
                bestTime: 0,
                lastTime: 0,
                gamesPlayed: 0
            };

        }

    }

    function saveProgress() {

        try {

            const firstGame = progress.gamesPlayed === 0;

            progress.gamesPlayed++;

            progress.lastScore = score;
            progress.lastMoves = moves;
            progress.lastTime = seconds;

            if (
                firstGame ||
                score > progress.bestScore
            ) {
                progress.bestScore = score;
            }

            if (
                firstGame ||
                moves < progress.bestMoves
            ) {
                progress.bestMoves = moves;
            }

            if (
                firstGame ||
                seconds < progress.bestTime
            ) {
                progress.bestTime = seconds;
            }

            progress.sessions = progress.gamesPlayed;

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(progress)
            );

        } catch (error) {

            console.warn(
                "Could not save memory progress.",
                error
            );

        }

    }

    /* =====================================
       SOUND
    ===================================== */

    function playSound(type) {

        if (
            window.GAMEPLAY2 &&
            typeof window.GAMEPLAY2.playTone === "function"
        ) {

            const frequency = {
                flip: 500,
                match: 850,
                wrong: 250,
                finish: 1000
            }[type] || 500;

            window.GAMEPLAY2.playTone(frequency, 100);

        }

    }

    /* =====================================
       DIFFICULTY
    ===================================== */

    function getPairCount() {

        const level = difficulty.value;

        if (level === "easy") return 4;
        if (level === "hard") return 8;

        return 6;

    }

    /* =====================================
       SHUFFLE
    ===================================== */

    function shuffle(array) {

        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] = [
                result[j],
                result[i]
            ];

        }

        return result;

    }

    /* =====================================
       TIMER
    ===================================== */

    function startTimer() {

        stopTimer();

        timer = setInterval(() => {

            if (!gameStarted || gameFinished) return;

            seconds++;

            updateDisplay();

        }, 1000);

    }

    function stopTimer() {

        clearInterval(timer);
        timer = null;

    }

    function formatTime(value) {

        const minutes = Math.floor(value / 60);
        const remaining = value % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(remaining).padStart(2, "0")
        );

    }

    /* =====================================
       SCORE
    ===================================== */

    function calculateScore() {

        const pairCount = getPairCount();

        const baseScore = pairCount * 100;

        const movePenalty = Math.max(
            0,
            (moves - pairCount) * 10
        );

        const timePenalty = Math.floor(seconds / 5);

        return Math.max(
            0,
            baseScore - movePenalty - timePenalty
        );

    }

    /* =====================================
       DISPLAY
    ===================================== */

    function updateDisplay() {

        movesDisplay.textContent = moves;
        matchesDisplay.textContent = matches;
        timeDisplay.textContent = formatTime(seconds);

        score = calculateScore();

        scoreDisplay.textContent = score;

    }

    /* =====================================
       CARD CREATION
    ===================================== */

    function createCard(symbol, index) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "memory-card";

        button.dataset.symbol = symbol;
        button.dataset.index = index;

        button.textContent = "?";

        button.setAttribute(
            "aria-label",
            "Hidden card " + (index + 1)
        );

        button.addEventListener("click", () => {
            handleCardClick(button);
        });

        return button;

    }

    /* =====================================
       START GAME
    ===================================== */

    function startGame() {

        stopTimer();

        clearTimeout(mismatchTimer);
        mismatchTimer = null;

        const pairCount = getPairCount();

        const selectedSymbols = shuffle(symbols).slice(
            0,
            pairCount
        );

        cards = shuffle([
            ...selectedSymbols,
            ...selectedSymbols
        ]);

        selectedCards = [];

        moves = 0;
        matches = 0;
        score = 0;
        seconds = 0;

        gameStarted = true;
        gameFinished = false;
        locked = false;

        message.className = "memory-message";
        message.textContent = "Find all matching pairs!";

        board.replaceChildren();

        cards.forEach((symbol, index) => {

            board.appendChild(
                createCard(symbol, index)
            );

        });

        updateDisplay();

        startTimer();

    }

    /* =====================================
       CARD CLICK
    ===================================== */

    function handleCardClick(button) {

        if (!gameStarted || gameFinished || locked) return;

        if (
            button.classList.contains("flipped") ||
            button.classList.contains("matched")
        ) return;

        button.classList.add("flipped");

        button.textContent = button.dataset.symbol;

        button.setAttribute(
            "aria-label",
            "Card " + button.dataset.symbol
        );

        selectedCards.push(button);

        playSound("flip");

        if (selectedCards.length === 2) {

            moves++;

            updateDisplay();

            checkMatch();

        }

    }

    /* =====================================
       CHECK MATCH
    ===================================== */

    function checkMatch() {

        const first = selectedCards[0];
        const second = selectedCards[1];

        const isMatch =
            first.dataset.symbol === second.dataset.symbol;

        if (isMatch) {

            first.classList.add("matched");
            second.classList.add("matched");

            first.disabled = true;
            second.disabled = true;

            selectedCards = [];

            matches++;

            updateDisplay();

            playSound("match");

            message.textContent =
                "Great! You found a matching pair.";

            if (matches === getPairCount()) {
                finishGame();
            }

        } else {

            locked = true;

            playSound("wrong");

            message.textContent =
                "Not a match. Try again!";

            mismatchTimer = setTimeout(() => {

                if (!gameStarted || gameFinished) return;

                first.classList.remove("flipped");
                second.classList.remove("flipped");

                first.textContent = "?";
                second.textContent = "?";

                first.setAttribute(
                    "aria-label",
                    "Hidden card"
                );

                second.setAttribute(
                    "aria-label",
                    "Hidden card"
                );

                selectedCards = [];

                locked = false;

                mismatchTimer = null;

            }, 800);

        }

    }

    /* =====================================
       FINISH GAME
    ===================================== */

    function finishGame() {

        if (gameFinished) return;

        gameFinished = true;
        gameStarted = false;

        stopTimer();

        clearTimeout(mismatchTimer);
        mismatchTimer = null;

        score = calculateScore();

        saveProgress();

        message.className =
            "memory-message success";

        message.textContent =
            "🎉 Congratulations! You matched all pairs! " +
            "Moves: " + moves +
            " | Time: " + formatTime(seconds) +
            " | Score: " + score +
            " | Best Score: " + progress.bestScore;

        playSound("finish");

    }

    /* =====================================
       RESET
    ===================================== */

    function resetGame() {

        stopTimer();

        clearTimeout(mismatchTimer);
        mismatchTimer = null;

        gameStarted = false;
        gameFinished = false;
        locked = false;

        selectedCards = [];
        cards = [];

        moves = 0;
        matches = 0;
        score = 0;
        seconds = 0;

        movesDisplay.textContent = "0";
        matchesDisplay.textContent = "0";
        timeDisplay.textContent = "00:00";
        scoreDisplay.textContent = "0";

        board.replaceChildren();

        const info = document.createElement("p");

        info.textContent =
            "Press Start Game to begin.";

        board.appendChild(info);

        message.className = "memory-message";
        message.textContent = "Ready to play!";

    }

    /* =====================================
       BUTTONS
    ===================================== */

    startButton.addEventListener("click", startGame);

    restartButton.addEventListener("click", startGame);

    difficulty.addEventListener("change", resetGame);

    /* =====================================
       INITIALIZE
    ===================================== */

    resetGame();

    console.log("Memory Match initialized.");

});
