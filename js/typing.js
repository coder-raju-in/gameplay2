
/* =========================================
   GAMEPLAY2 - TYPING MASTER PRO
   Typing Engine - Updated Progress System
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const modeSelect = $("typingMode");
    const difficultySelect = $("typingDifficulty");
    const durationSelect = $("typingDuration");

    const targetText = $("targetText");
    const typingInput = $("typingInput");

    const startButton = $("startTyping");
    const newButton = $("newTyping");
    const pauseButton = $("pauseTyping");
    const resetButton = $("resetTyping");

    const wpmDisplay = $("typingWPM");
    const cpmDisplay = $("typingCPM");
    const accuracyDisplay = $("typingAccuracy");
    const mistakesDisplay = $("typingMistakes");

    const progressBar = $("typingProgress");
    const message = $("typingMessage");
    const keyboard = $("onScreenKeyboard");

    if (!modeSelect || !typingInput || !targetText) return;

    const STORAGE_KEY = "gameplay2-typing-progress-v1";

    let target = "";
    let startedAt = 0;
    let elapsedBeforePause = 0;
    let timer = null;
    let duration = 60;

    let running = false;
    let paused = false;
    let finished = false;

    let bestWPM = 0;

    const samples = {

        uppercase: {
            easy: ["ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
            medium: [
                "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                "THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG"
            ],
            hard: [
                "ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789",
                "PRACTICE MAKES PERFECT. KEEP LEARNING EVERY DAY."
            ]
        },

        lowercase: {
            easy: ["abcdefghijklmnopqrstuvwxyz"],
            medium: [
                "abcdefghijklmnopqrstuvwxyz",
                "the quick brown fox jumps over the lazy dog"
            ],
            hard: [
                "abcdefghijklmnopqrstuvwxyz 0123456789",
                "practice makes progress when you stay consistent."
            ]
        },

        mixed: {
            easy: ["Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj"],
            medium: [
                "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm",
                "Learn Every Day And Build New Skills."
            ],
            hard: [
                "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn",
                "Practice makes progress. Keep learning and improving!"
            ]
        },

        words: {
            easy: ["apple book cat dog fish house tree water"],
            medium: [
                "computer keyboard monitor internet software hardware",
                "learning practice progress challenge knowledge"
            ],
            hard: [
                "programming development algorithm function variable database",
                "accuracy consistency concentration productivity"
            ]
        },

        sentences: {
            easy: [
                "I love learning new things.",
                "Practice every day."
            ],
            medium: [
                "Typing is an important computer skill.",
                "Learning new skills can open many opportunities."
            ],
            hard: [
                "Consistent practice improves typing speed and accuracy.",
                "Programming requires patience, creativity and logical thinking."
            ]
        },

        paragraph: {
            easy: [
                "Learning is a journey. Every day gives us a new opportunity to improve our knowledge and skills."
            ],
            medium: [
                "Computers are useful tools in our daily lives. We use them for learning, communication, creativity and problem solving. Regular practice helps us become more confident."
            ],
            hard: [
                "Technology continues to transform education, communication and professional opportunities. Developing digital skills through consistent practice can help people understand complex problems, explore creative ideas and build useful projects."
            ]
        },

        numbers: {
            easy: ["0123456789"],
            medium: [
                "12345 67890 24680 13579",
                "2026 123 456 789 1000"
            ],
            hard: [
                "1234567890 9876543210 1029384756",
                "314159 265358 979323 846264 338327"
            ]
        },

        symbols: {
            easy: ["! @ # $ % ^ & *"],
            medium: [
                "! @ # $ % ^ & * ( ) - + =",
                "[ ] { } ; : ' \" , . / ?"
            ],
            hard: [
                "!@#$%^&*()_+-=[]{};:',.<>/?",
                "price = 100; total += 25; result = 125;"
            ]
        },

        coding: {
            easy: [
                "print('Hello World')",
                "name = 'Raju'"
            ],
            medium: [
                "for i in range(5): print(i)",
                "if age >= 18: print('Adult')"
            ],
            hard: [
                "def calculate_total(price, tax): return price + tax",
                "for number in range(1, 11): print(number * number)"
            ]
        },

        speed: {
            easy: [
                "The sun rises in the east and sets in the west.",
                "Small steps can lead to great achievements."
            ],
            medium: [
                "Typing quickly requires practice, focus and accuracy.",
                "Technology makes information easier to access."
            ],
            hard: [
                "Efficient communication depends on clarity, accuracy and consistency.",
                "Creative problem solving helps us discover better solutions."
            ]
        },

        accuracy: {
            easy: [
                "Practice slowly and type every letter correctly.",
                "Accuracy is more important than speed."
            ],
            medium: [
                "Careful typing helps reduce mistakes and improve performance.",
                "Focus on each character and maintain a steady rhythm."
            ],
            hard: [
                "Precision, consistency and concentration are essential typing skills.",
                "Carefully reproduce punctuation, spacing and capitalization."
            ]
        },

        time: {
            easy: [
                "Start typing and do your best before the timer ends."
            ],
            medium: [
                "Use your time wisely and maintain accurate typing throughout the challenge."
            ],
            hard: [
                "Complete as much of the displayed passage as possible before the countdown reaches zero."
            ]
        }

    };


    /* =====================================
       STORAGE
    ===================================== */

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

        bestWPM = Number(saved.bestWPM) || 0;

    }

    function saveProgress(stats) {

        try {

            const saved = getSavedProgress();

            const score = Math.round(
                stats.wpm * stats.accuracy / 100
            );

            saved.bestWPM = Math.max(
                Number(saved.bestWPM) || 0,
                stats.wpm
            );

            saved.bestCPM = Math.max(
                Number(saved.bestCPM) || 0,
                stats.cpm
            );

            saved.bestAccuracy = Math.max(
                Number(saved.bestAccuracy) || 0,
                stats.accuracy
            );

            saved.bestScore = Math.max(
                Number(saved.bestScore) || 0,
                score
            );

            saved.lastWPM = stats.wpm;
            saved.lastCPM = stats.cpm;
            saved.lastAccuracy = stats.accuracy;
            saved.lastScore = score;
            saved.lastMistakes = stats.mistakes;

            saved.gamesPlayed =
                (Number(saved.gamesPlayed) ||
                Number(saved.sessions) || 0) + 1;

            saved.sessions = saved.gamesPlayed;

            saved.lastPlayed = new Date().toISOString();

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(saved)
            );

            bestWPM = saved.bestWPM;

        } catch (error) {

            console.warn(
                "Could not save typing progress.",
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

            const frequency =
                type === "success" ? 850 : 450;

            window.GAMEPLAY2.playTone(frequency, 100);

        }

    }


    /* =====================================
       RANDOM TEXT
    ===================================== */

    function getRandomText() {

        const mode = modeSelect.value;
        const difficulty = difficultySelect.value;

        const options =
            samples[mode]?.[difficulty] ||
            samples[mode]?.medium ||
            ["Keep learning and practising every day."];

        return options[
            Math.floor(Math.random() * options.length)
        ];

    }


    /* =====================================
       TIMER
    ===================================== */

    function getElapsedSeconds() {

        if (!startedAt) return 0;

        if (paused || !running) {
            return elapsedBeforePause;
        }

        return Math.max(
            0,
            (Date.now() - startedAt) / 1000
        );

    }

    function stopTimer() {

        clearInterval(timer);
        timer = null;

    }

    function startTimer() {

        stopTimer();

        timer = setInterval(updateTimer, 250);

    }

    function updateTimer() {

        if (!running || paused || finished) return;

        const elapsed = getElapsedSeconds();

        const remaining = Math.max(
            0,
            duration - elapsed
        );

        const seconds = Math.ceil(remaining);

        message.textContent =
            "Time remaining: " +
            Math.floor(seconds / 60) +
            ":" +
            String(seconds % 60).padStart(2, "0");

        updateStats();

        if (remaining <= 0) {
            finishPractice("Time is up!");
        }

    }


    /* =====================================
       UPDATE STATS
    ===================================== */

    function updateStats() {

        const typed = typingInput.value;

        let correct = 0;
        let mistakes = 0;

        for (let i = 0; i < typed.length; i++) {

            if (typed[i] === target[i]) {
                correct++;
            } else {
                mistakes++;
            }

        }

        const accuracy = typed.length
            ? Math.round((correct / typed.length) * 100)
            : 100;

        const elapsed = getElapsedSeconds();

        // Avoid unrealistic rates when elapsed time is very short.
        const minutes = Math.max(elapsed / 60, 1 / 60);

        const wpm = Math.round((correct / 5) / minutes);
        const cpm = Math.round(correct / minutes);

        wpmDisplay.textContent = wpm;
        cpmDisplay.textContent = cpm;
        accuracyDisplay.textContent = accuracy + "%";
        mistakesDisplay.textContent = mistakes;

        const progress = target.length
            ? Math.min(
                (typed.length / target.length) * 100,
                100
            )
            : 0;

        progressBar.style.width = progress + "%";

        return {
            correct,
            mistakes,
            accuracy,
            wpm,
            cpm
        };

    }


    /* =====================================
       TARGET DISPLAY
    ===================================== */

    function renderTarget() {

        const typed = typingInput.value;

        targetText.replaceChildren();

        for (let i = 0; i < target.length; i++) {

            const span = document.createElement("span");

            span.textContent = target[i];

            if (i < typed.length) {

                span.className =
                    typed[i] === target[i]
                        ? "correct"
                        : "incorrect";

            } else if (
                i === typed.length &&
                running &&
                !paused
            ) {

                span.className = "current";

            }

            targetText.appendChild(span);

        }

    }


    /* =====================================
       START PRACTICE
    ===================================== */

    function startPractice() {

        stopTimer();

        target = getRandomText();

        typingInput.value = "";
        typingInput.disabled = false;

        duration = Number(durationSelect.value) || 60;

        startedAt = Date.now();
        elapsedBeforePause = 0;

        running = true;
        paused = false;
        finished = false;

        pauseButton.disabled = false;
        pauseButton.textContent = "Pause";

        message.className = "typing-message";
        message.textContent = "Start typing!";

        renderTarget();
        updateStats();
        startTimer();

        typingInput.focus();

    }


    /* =====================================
       TYPING INPUT
    ===================================== */

    typingInput.addEventListener("input", () => {

        if (!running || paused || finished) return;

        if (typingInput.value.length > target.length) {

            typingInput.value =
                typingInput.value.slice(0, target.length);

        }

        renderTarget();

        const stats = updateStats();

        if (typingInput.value === target) {

            finishPractice("Completed successfully!");

        } else if (stats.mistakes > 0) {

            message.textContent =
                "Check your typing. Mistakes: " +
                stats.mistakes;

        } else {

            message.textContent = "Good! Keep going.";

        }

    });


    /* =====================================
       FINISH PRACTICE
    ===================================== */

    function finishPractice(reason) {

        if (finished) return;

        // Freeze elapsed time before stopping the game.
        elapsedBeforePause = getElapsedSeconds();

        running = false;
        paused = false;
        finished = true;

        stopTimer();

        const stats = updateStats();

        saveProgress(stats);

        typingInput.disabled = true;

        pauseButton.disabled = true;

        message.className = "typing-message success";

        message.textContent =
            reason +
            " Final WPM: " + stats.wpm +
            " | CPM: " + stats.cpm +
            " | Accuracy: " + stats.accuracy +
            "% | Best WPM: " + bestWPM;

        renderTarget();

        playSound("success");

    }


    /* =====================================
       PAUSE / RESUME
    ===================================== */

    function togglePause() {

        if (!running && !paused) return;

        if (!paused) {

            elapsedBeforePause = getElapsedSeconds();

            paused = true;

            pauseButton.textContent = "Resume";

            message.textContent = "Practice paused.";

            typingInput.disabled = true;

        } else {

            startedAt = Date.now() -
                elapsedBeforePause * 1000;

            paused = false;

            pauseButton.textContent = "Pause";

            message.textContent = "Practice resumed.";

            typingInput.disabled = false;

            typingInput.focus();

        }

        renderTarget();

    }


    /* =====================================
       RESET
    ===================================== */

    function resetPractice() {

        stopTimer();

        running = false;
        paused = false;
        finished = false;

        startedAt = 0;
        elapsedBeforePause = 0;

        typingInput.value = "";
        typingInput.disabled = true;

        pauseButton.disabled = true;
        pauseButton.textContent = "Pause";

        wpmDisplay.textContent = "0";
        cpmDisplay.textContent = "0";
        accuracyDisplay.textContent = "100%";
        mistakesDisplay.textContent = "0";

        progressBar.style.width = "0%";

        message.className = "typing-message";
        message.textContent = "Ready to practice.";

        if (target) {
            renderTarget();
        }

    }


    /* =====================================
       ON-SCREEN KEYBOARD
    ===================================== */

    if (keyboard) {

        keyboard.querySelectorAll(".key").forEach(button => {

            button.addEventListener("click", () => {

                if (!running || paused || finished) return;

                const key = button.dataset.key ||
                    button.textContent.trim();

                if (key === "Backspace") {

                    typingInput.value =
                        typingInput.value.slice(0, -1);

                } else if (key === "Enter") {

                    insertCharacter("\n");

                } else {

                    insertCharacter(key);

                }

                typingInput.dispatchEvent(
                    new Event("input", { bubbles: true })
                );

                playSound("key");

            });

        });

    }

    function insertCharacter(character) {

        if (typingInput.value.length >= target.length) return;

        typingInput.value += character;

    }


    /* =====================================
       MODE BUTTONS
    ===================================== */

    startButton.addEventListener("click", startPractice);

    newButton.addEventListener("click", startPractice);

    resetButton.addEventListener("click", resetPractice);

    pauseButton.addEventListener("click", togglePause);

    modeSelect.addEventListener("change", resetPractice);

    difficultySelect.addEventListener("change", resetPractice);

    durationSelect.addEventListener("change", resetPractice);


    /* =====================================
       PHYSICAL KEYBOARD HIGHLIGHT
    ===================================== */

    document.addEventListener("keydown", event => {

        if (!running || paused || finished) return;

        if (document.activeElement !== typingInput) return;

        if (event.key === "Tab") return;

        const keys = keyboard?.querySelectorAll(".key") || [];

        keys.forEach(button => {

            button.classList.remove("active");

            const value = button.dataset.key ||
                button.textContent.trim();

            if (
                value.toLowerCase() ===
                event.key.toLowerCase()
            ) {

                button.classList.add("active");

                setTimeout(() => {
                    button.classList.remove("active");
                }, 150);

            }

        });

    });


    /* =====================================
       INITIALIZE
    ===================================== */

    loadProgress();

    resetPractice();

    console.log("Typing Master Pro is ready.");

});
