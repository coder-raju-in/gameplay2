
/* =========================================
   GAMEPLAY2 - BINARY & NUMBER SYSTEM
   Final Fixed Game Engine
========================================= */

(function () {
  "use strict";

  const DATA = window.GAMEPLAY2_BINARY_DATA;

  if (!DATA || !DATA.valid || DATA.totalQuestions !== 200) {
    console.error("Binary question database error.");
    return;
  }

  const $ = id => document.getElementById(id);

  const el = {
    selectionMessage: $("binarySelectionMessage"),
    category: $("binaryCategory"),
    difficulty: $("binaryDifficulty"),
    duration: $("binaryDuration"),
    limit: $("binaryLimit"),
    start: $("binaryStart"),
    game: $("binaryGame"),
    question: $("binaryQuestion"),
    options: $("binaryOptions"),
    score: $("binaryScore"),
    correct: $("binaryCorrect"),
    wrong: $("binaryWrong"),
    time: $("binaryTime"),
    best: $("binaryBest"),
    number: $("binaryQuestionNumber"),
    submit: $("binarySubmit"),
    hintButton: $("binaryHintButton"),
    hint: $("binaryHint"),
    skip: $("binarySkip"),
    pause: $("binaryPause"),
    reset: $("binaryReset"),
    message: $("binaryMessage"),
    result: $("binaryResult"),
    finalScore: $("binaryFinalScore"),
    resultMessage: $("binaryResultMessage"),
    again: $("binaryAgain")
  };

  const STORAGE_KEY = "gameplay2-binary-progress-v2";

  const state = {
    category: "all",
    difficulty: "all",
    duration: 60,
    limit: 10,
    questions: [],
    index: 0,
    score: 0,
    correct: 0,
    wrong: 0,
    hintsUsed: 0,
    timeLeft: 60,
    bestScore: 0,
    gamesPlayed: 0,
    running: false,
    paused: false,
    completed: false,
    answered: false,
    timer: null,
    nextTimer: null,
    nextDelay: 900,
    nextDeadline: 0
  };

  let selectedAnswer = null;

  // STORAGE

  function loadProgress() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );

      state.bestScore = Number(saved.bestScore) || 0;
      state.gamesPlayed = Number(saved.gamesPlayed) || 0;
    } catch (error) {
      state.bestScore = 0;
      state.gamesPlayed = 0;
    }

    updateStats();
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        bestScore: state.bestScore,
        gamesPlayed: state.gamesPlayed,
        sessions: state.gamesPlayed,
        lastScore: state.score,
        lastCorrect: state.correct,
        lastWrong: state.wrong,
        lastCategory: state.category,
        lastDifficulty: state.difficulty,
        lastHintsUsed: state.hintsUsed,
        updatedAt: Date.now()
      }));
    } catch (error) {
      console.warn("Progress could not be saved.");
    }
  }

  // HELPERS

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

  function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;

    return (
      String(min).padStart(2, "0") +
      ":" +
      String(sec).padStart(2, "0")
    );
  }

  function sound(type) {
    if (!window.GAMEPLAY2) return;

    if (typeof window.GAMEPLAY2.playTone !== "function") {
      return;
    }

    if (type === "correct") {
      window.GAMEPLAY2.playTone(700, 0.12);
    } else if (type === "wrong") {
      window.GAMEPLAY2.playTone(220, 0.15);
    } else {
      window.GAMEPLAY2.playTone(850, 0.2);
    }
  }

  function message(text, type = "") {
    if (!el.message) return;

    el.message.textContent = text;
    el.message.className = "binary-message";

    if (type) {
      el.message.classList.add(type);
    }
  }

  function updateStats() {
    if (el.score) el.score.textContent = state.score;
    if (el.correct) el.correct.textContent = state.correct;
    if (el.wrong) el.wrong.textContent = state.wrong;
    if (el.time) el.time.textContent = formatTime(state.timeLeft);
    if (el.best) el.best.textContent = state.bestScore;

    if (el.number) {
      el.number.textContent = state.questions.length
        ? `${Math.min(state.index + 1, state.questions.length)} / ${state.questions.length}`
        : "0 / 0";
    }
  }

  function clearNextTimer() {
    if (state.nextTimer) {
      clearTimeout(state.nextTimer);
      state.nextTimer = null;
    }
  }

  function clearTimers() {
    clearNextTimer();

    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
  }

  // CATEGORY

  function selectCategory(category) {
    state.category = category;

    if (el.category) {
      el.category.value = category;
    }

    const names = {
      all: "All Number Systems",
      binary: "Binary System",
      decimal: "Decimal System",
      octal: "Octal System",
      hexadecimal: "Hexadecimal System",
      conversion: "Number Conversion",
      mixed: "Mixed Challenge"
    };

    const count = DATA.getQuestions(category, "all").length;

    if (el.selectionMessage) {
      el.selectionMessage.textContent =
        `${names[category] || category}: ${count} questions available.`;
    }

    document.querySelectorAll("[data-category]").forEach(card => {
      card.classList.toggle(
        "selected",
        card.dataset.category === category
      );
    });
  }

  // START

  function startGame() {
    clearTimers();

    state.category = el.category.value;
    state.difficulty = el.difficulty.value;
    state.duration = Number(el.duration.value);
    state.limit = Number(el.limit.value);

    const available = DATA.getQuestions(
      state.category,
      state.difficulty
    );

    if (!available.length) {
      message("No questions available.", "error");
      return;
    }

    const shuffled = shuffle(available);

    state.questions = state.limit === 0
      ? shuffled
      : shuffled.slice(0, Math.min(state.limit, shuffled.length));

    state.index = 0;
    state.score = 0;
    state.correct = 0;
    state.wrong = 0;
    state.hintsUsed = 0;
    state.timeLeft = state.duration;

    state.running = true;
    state.paused = false;
    state.completed = false;
    state.answered = false;
    state.nextDelay = 900;

    selectedAnswer = null;

    el.game.hidden = false;
    el.result.hidden = true;

    el.start.textContent = "Restart Practice";
    el.pause.textContent = "Pause";
    el.pause.disabled = false;

    updateStats();
    showQuestion();
    startTimer();

    message("Practice started. Good luck!", "success");
  }

  // QUESTION

  function showQuestion() {
    if (!state.running || state.completed) return;

    const question = state.questions[state.index];

    if (!question) {
      finishGame("All questions completed!");
      return;
    }

    selectedAnswer = null;
    state.answered = false;

    el.question.textContent = question.question;
    el.options.innerHTML = "";

    shuffle(question.options).forEach(option => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "binary-option";
      button.textContent = option;

      button.addEventListener("click", () => {
        selectAnswer(option);
      });

      el.options.appendChild(button);
    });

    el.hint.hidden = true;
    el.hint.textContent = "";

    el.submit.disabled = false;
    el.skip.disabled = false;
    el.hintButton.disabled = false;

    updateStats();
  }

  // SELECT ANSWER

  function selectAnswer(answer) {
    if (
      !state.running ||
      state.paused ||
      state.answered
    ) return;

    selectedAnswer = answer;

    el.options.querySelectorAll("button").forEach(button => {
      button.classList.toggle(
        "selected",
        button.textContent === answer
      );
    });
  }

  // SUBMIT

  function submitAnswer() {
    if (
      !state.running ||
      state.paused ||
      state.completed ||
      state.answered
    ) return;

    if (selectedAnswer === null) {
      message("Please select an answer first.", "warning");
      return;
    }

    const question = state.questions[state.index];

    state.answered = true;

    el.options.querySelectorAll("button").forEach(button => {
      button.disabled = true;

      if (button.textContent === question.answer) {
        button.classList.add("correct");
      }

      if (
        button.textContent === selectedAnswer &&
        selectedAnswer !== question.answer
      ) {
        button.classList.add("wrong");
      }
    });

    if (selectedAnswer === question.answer) {
      state.correct++;

      const points = {
        easy: 10,
        medium: 15,
        hard: 20
      };

      state.score += points[state.difficulty] || 10;

      message("Correct answer! Well done.", "success");
      sound("correct");

    } else {
      state.wrong++;

      message(
        `Incorrect. Correct answer: ${question.answer}`,
        "error"
      );

      sound("wrong");
    }

    el.submit.disabled = true;
    el.skip.disabled = true;
    el.hintButton.disabled = true;

    updateStats();
    scheduleNextQuestion(900);
  }

  // NEXT QUESTION TIMER

  function scheduleNextQuestion(delay) {
    clearNextTimer();

    state.nextDelay = delay;
    state.nextDeadline = Date.now() + delay;

    if (state.paused || !state.running) return;

    state.nextTimer = setTimeout(() => {
      state.nextTimer = null;

      if (
        !state.running ||
        state.paused ||
        state.completed
      ) return;

      nextQuestion();

    }, delay);
  }

  function nextQuestion() {
    if (!state.running || state.completed) return;

    state.index++;

    if (state.index >= state.questions.length) {
      finishGame("You completed all selected questions!");
      return;
    }

    showQuestion();
  }

  // SKIP

  function skipQuestion() {
    if (
      !state.running ||
      state.paused ||
      state.completed ||
      state.answered
    ) return;

    state.wrong++;

    message("Question skipped.", "warning");

    updateStats();
    nextQuestion();
  }

  // HINT

  function showHint() {
    if (
      !state.running ||
      state.paused ||
      state.completed ||
      state.answered
    ) return;

    const question = state.questions[state.index];

    el.hint.textContent =
      question.hint || "Think carefully about the number system.";

    el.hint.hidden = false;
    el.hintButton.disabled = true;

    state.hintsUsed++;

    message("Hint revealed.", "info");
  }

  // TIMER

  function startTimer() {
    if (state.timer) {
      clearInterval(state.timer);
    }

    state.timer = setInterval(() => {
      if (
        !state.running ||
        state.paused ||
        state.completed
      ) return;

      state.timeLeft--;

      updateStats();

      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        updateStats();
        finishGame("Time is up!");
      }

    }, 1000);
  }

  // PAUSE / RESUME

  function togglePause() {
    if (!state.running || state.completed) return;

    if (!state.paused) {
      state.paused = true;

      if (state.nextTimer) {
        state.nextDelay = Math.max(
          0,
          state.nextDeadline - Date.now()
        );

        clearNextTimer();
      }

      el.pause.textContent = "Resume";

      el.options.querySelectorAll("button").forEach(button => {
        button.disabled = true;
      });

      el.submit.disabled = true;
      el.skip.disabled = true;
      el.hintButton.disabled = true;

      message("Practice paused.", "warning");

    } else {
      state.paused = false;

      el.pause.textContent = "Pause";

      if (state.answered) {
        scheduleNextQuestion(state.nextDelay);
      } else {
        el.options.querySelectorAll("button").forEach(button => {
          button.disabled = false;
        });

        el.submit.disabled = false;
        el.skip.disabled = false;
        el.hintButton.disabled = el.hint.hidden === false;
      }

      message("Practice resumed.", "success");
    }
  }

  // FINISH

  function finishGame(reason) {
    if (state.completed) return;

    clearTimers();

    state.running = false;
    state.paused = false;
    state.completed = true;

    state.gamesPlayed++;

    if (state.score > state.bestScore) {
      state.bestScore = state.score;
    }

    saveProgress();
    updateStats();

    el.game.hidden = true;
    el.result.hidden = false;

    el.finalScore.textContent = state.score;

    el.resultMessage.textContent =
      `${reason} Correct: ${state.correct}. Wrong or skipped: ${state.wrong}. Hints used: ${state.hintsUsed}.`;

    el.pause.disabled = true;
    el.start.textContent = "Start Again";

    sound("finish");
  }

  // RESET

  function resetGame() {
    clearTimers();

    state.running = false;
    state.paused = false;
    state.completed = false;
    state.answered = false;

    state.questions = [];
    state.index = 0;

    state.score = 0;
    state.correct = 0;
    state.wrong = 0;
    state.hintsUsed = 0;

    state.timeLeft = Number(el.duration.value);

    selectedAnswer = null;

    el.game.hidden = true;
    el.result.hidden = true;

    el.start.textContent = "Start Practice";
    el.pause.textContent = "Pause";
    el.pause.disabled = false;

    message("Practice reset. Ready to start again.");

    updateStats();
  }

  // EVENTS

  el.start.addEventListener("click", startGame);
  el.pause.addEventListener("click", togglePause);
  el.submit.addEventListener("click", submitAnswer);
  el.skip.addEventListener("click", skipQuestion);
  el.reset.addEventListener("click", resetGame);
  el.hintButton.addEventListener("click", showHint);
  el.again.addEventListener("click", startGame);

  document.querySelectorAll("[data-category]").forEach(card => {
    card.addEventListener("click", () => {
      selectCategory(card.dataset.category);
    });
  });

  el.category.addEventListener("change", () => {
    selectCategory(el.category.value);
  });

  // INIT

  loadProgress();
  updateStats();

  el.game.hidden = true;
  el.result.hidden = true;

  selectCategory(el.category.value || "all");

  console.log(
    "Gameplay2 Binary loaded successfully:",
    DATA.totalQuestions,
    "questions"
  );

})();
