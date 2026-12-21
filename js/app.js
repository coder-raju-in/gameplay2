
/* =========================================
   GAMEPLAY2 - MAIN JAVASCRIPT
   Games, Typing, Computer, Binary & Python
========================================= */

"use strict";

/* =========================================
   1. BASIC ELEMENTS
========================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const themeToggle = document.getElementById("themeToggle");

const gameModal = document.getElementById("gameModal");
const gameTitle = document.getElementById("gameTitle");
const gameArea = document.getElementById("gameArea");

const closeGame = document.getElementById("closeGame");
const modalClose = document.getElementById("modalClose");

const pythonCode = document.getElementById("pythonCode");
const pythonOutput = document.getElementById("pythonOutput");
const runPython = document.getElementById("runPython");
const clearPython = document.getElementById("clearPython");
const pythonStatus = document.getElementById("pythonStatus");

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


/* =========================================
   2. MOBILE MENU
========================================= */

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");

    menuToggle.textContent =
      mainNav.classList.contains("active") ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });

}


/* =========================================
   3. DARK / LIGHT THEME
========================================= */

function updateThemeButton() {

  const isLight =
    document.body.classList.contains("light-theme");

  if (themeToggle) {
    themeToggle.textContent = isLight ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
  }
}

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    updateThemeButton();

    try {
      localStorage.setItem(
        "gameplay2-theme",
        document.body.classList.contains("light-theme")
          ? "light"
          : "dark"
      );
    } catch (error) {
      console.warn("Theme preference could not be saved.");
    }

  });

}

try {

  if (localStorage.getItem("gameplay2-theme") === "light") {
    document.body.classList.add("light-theme");
  }

} catch (error) {
  console.warn("Theme preference unavailable.");
}

updateThemeButton();


/* =========================================
   4. GAME SYSTEM
========================================= */

let currentGame = "";
let gameTimer = null;
let gameState = {};
let pyodideInstance = null;
let pyodideLoading = null;

function stopGameTimer() {

  if (gameTimer) {
    clearInterval(gameTimer);
    gameTimer = null;
  }

}

function openGame(id) {

  stopGameTimer();

  currentGame = id;
  gameState = {};

  const game = gameInformation[id];

  gameTitle.textContent =
    game ? game.title : "Gameplay2 Practice";

  gameModal.classList.add("active");
  gameModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  gameArea.innerHTML = "";

  if (game && game.type === "typing") {
    startTypingGame(id);
  }

  else if (game && game.type === "memory") {
    startMemoryGame();
  }

  else if (game && game.type === "math") {
    startMathGame();
  }

  else if (game && game.type === "shortcut") {
    startShortcutGame();
  }

  else if (game && game.type === "quiz") {
    startQuizGame(game.questions);
  }

  else if (game && game.type === "binary") {
    startBinaryGame(id);
  }

  else if (game && game.type === "python") {
    showPythonChallenge(id);
  }

  else {
    gameArea.innerHTML =
      "<p>This activity is not available yet.</p>";
  }

}

function closeGameModal() {

  stopGameTimer();

  gameModal.classList.remove("active");
  gameModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  currentGame = "";

}

if (closeGame) {
  closeGame.addEventListener("click", closeGameModal);
}

if (modalClose) {
  modalClose.addEventListener("click", closeGameModal);
}

if (gameModal) {

  gameModal.addEventListener("click", event => {

    if (event.target === gameModal) {
      closeGameModal();
    }

  });

}

document.addEventListener("keydown", event => {

  if (event.key === "Escape" &&
      gameModal.classList.contains("active")) {
    closeGameModal();
  }

});


/* =========================================
   5. GAME INFORMATION
========================================= */

const gameInformation = {

  "typing-sprint": {
    title: "Typing Sprint",
    type: "typing",
    mode: "sentence"
  },

  "typing-letters": {
    title: "A-Z Letter Practice",
    type: "typing",
    mode: "letters"
  },

  "typing-case": {
    title: "Uppercase & Lowercase",
    type: "typing",
    mode: "case"
  },

  "typing-words": {
    title: "Word Typing",
    type: "typing",
    mode: "words"
  },

  "typing-sentences": {
    title: "Sentence Typing",
    type: "typing",
    mode: "sentence"
  },

  "typing-numbers": {
    title: "Number Typing",
    type: "typing",
    mode: "numbers"
  },

  "typing-symbols": {
    title: "Symbol Typing",
    type: "typing",
    mode: "symbols"
  },

  "typing-speed": {
    title: "Typing Speed Challenge",
    type: "typing",
    mode: "speed"
  },

  "typing-accuracy": {
    title: "Typing Accuracy",
    type: "typing",
    mode: "accuracy"
  },

  "typing-code": {
    title: "Code Typing",
    type: "typing",
    mode: "code"
  },

  "memory-match": {
    title: "Memory Match",
    type: "memory"
  },

  "quick-math": {
    title: "Quick Math",
    type: "math"
  },

  "shortcut-master": {
    title: "Shortcut Master",
    type: "shortcut"
  },

  "computer-shortcuts": {
    title: "Keyboard Shortcut Practice",
    type: "shortcut"
  },

  "mouse-practice": {
    title: "Mouse Practice",
    type: "quiz",
    questions: [
      ["Which button usually selects an item?", ["Left button", "Right button", "Scroll wheel", "None"], 0],
      ["What does double-click usually do?", ["Deletes files", "Opens an item", "Shuts down PC", "Changes language"], 1],
      ["What is scrolling used for?", ["Moving through a page", "Printing", "Saving", "Renaming"], 0],
      ["What does right-click commonly open?", ["A context menu", "A browser", "A keyboard", "A printer"], 0]
    ]
  },

  "hardware-quiz": {
    title: "Computer Hardware Quiz",
    type: "quiz",
    questions: [
      ["Which component is called the brain of a computer?", ["Monitor", "CPU", "Mouse", "Keyboard"], 1],
      ["Which device displays information?", ["Monitor", "RAM", "CPU", "SSD"], 0],
      ["Which device is used for typing?", ["Speaker", "Mouse", "Keyboard", "Printer"], 2],
      ["Which is an output device?", ["Keyboard", "Mouse", "Monitor", "Scanner"], 2]
    ]
  },

  "files-practice": {
    title: "Files & Folders Quiz",
    type: "quiz",
    questions: [
      ["Which extension is commonly used for HTML?", [".css", ".html", ".jpg", ".mp3"], 1],
      ["Which extension is used for Python files?", [".py", ".txt", ".png", ".exe"], 0],
      ["What is a folder used for?", ["Organising files", "Playing sound", "Typing text", "Charging a phone"], 0],
      ["Which shortcut commonly saves a file?", ["Ctrl + P", "Ctrl + S", "Ctrl + X", "Ctrl + Z"], 1]
    ]
  },

  "software-quiz": {
    title: "Software Quiz",
    type: "quiz",
    questions: [
      ["Which is an operating system?", ["Windows", "Keyboard", "Monitor", "Mouse"], 0],
      ["Which is a web browser?", ["Chrome", "RAM", "CPU", "SSD"], 0],
      ["Which software is used to write documents?", ["Word processor", "Calculator only", "Paint only", "BIOS"], 0],
      ["What does an operating system do?", ["Manages computer resources", "Only prints pages", "Only plays music", "Only stores photos"], 0]
    ]
  },

  "memory-quiz": {
    title: "Computer Memory Quiz",
    type: "quiz",
    questions: [
      ["What does RAM stand for?", ["Random Access Memory", "Read Access Machine", "Run All Memory", "Rapid Action Mode"], 0],
      ["Which memory is generally temporary?", ["ROM", "RAM", "DVD", "SSD"], 1],
      ["Which is a storage device?", ["SSD", "Mouse", "Monitor", "Keyboard"], 0],
      ["What does ROM stand for?", ["Read Only Memory", "Random Open Machine", "Run Only Mode", "Read Output Memory"], 0]
    ]
  },

  "binary-basics": {
    title: "Binary Basics",
    type: "binary"
  },

  "binary-decimal": {
    title: "Binary to Decimal",
    type: "binary"
  },

  "decimal-binary": {
    title: "Decimal to Binary",
    type: "binary"
  },

  "binary-hex": {
    title: "Binary to Hexadecimal",
    type: "binary"
  },

  "binary-addition": {
    title: "Binary Addition",
    type: "binary"
  },

  "number-system-quiz": {
    title: "Number System Quiz",
    type: "quiz",
    questions: [
      ["How many digits are used in binary?", ["2", "8", "10", "16"], 0],
      ["Which digits are used in binary?", ["1 and 2", "0 and 1", "0 to 9", "A to F"], 1],
      ["What is decimal 2 in binary?", ["10", "11", "01", "100"], 0],
      ["How many digits are used in decimal?", ["2", "8", "10", "16"], 2],
      ["Which base is used by hexadecimal?", ["2", "8", "10", "16"], 3]
    ]
  },

  "python-basics": {
    title: "Python Basics",
    type: "python"
  },

  "python-conditions": {
    title: "Python If & Else",
    type: "python"
  },

  "python-loops": {
    title: "Python Loops",
    type: "python"
  },

  "python-numbers": {
    title: "Python Number Programs",
    type: "python"
  },

  "python-strings": {
    title: "Python String Projects",
    type: "python"
  },

  "python-lists": {
    title: "Python Lists & Tuples",
    type: "python"
  },

  "python-quiz": {
    title: "Python Quiz",
    type: "quiz",
    questions: [
      ["Which function displays output in Python?", ["show()", "print()", "write()", "display()"], 1],
      ["Which symbol starts a comment?", ["//", "#", "/*", "$"], 1],
      ["Which data type stores True or False?", ["int", "str", "bool", "list"], 2],
      ["Which keyword creates a function?", ["function", "define", "def", "fun"], 2],
      ["Which function gives the length of a list?", ["size()", "countall()", "len()", "total()"], 2]
    ]
  },

  "python-challenges": {
    title: "Python Coding Challenges",
    type: "python"
  }

};


/* =========================================
   6. OPEN GAME BUTTONS
========================================= */

document.querySelectorAll("[data-game]").forEach(button => {

  button.addEventListener("click", () => {

    const id = button.getAttribute("data-game");

    openGame(id);

  });

});


/* =========================================
   7. TYPING GAMES
========================================= */

const typingTexts = {

  letters: [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "Aa Bb Cc Dd Ee Ff Gg",
    "Hh Ii Jj Kk Ll Mm Nn"
  ],

  case: [
    "Aa Bb Cc Dd Ee Ff Gg Hh",
    "ABC abc DEF def GHI ghi",
    "Learn To Type With Accuracy"
  ],

  words: [
    "apple computer keyboard internet",
    "python coding learning practice",
    "school student knowledge science",
    "javascript website programming"
  ],

  sentence: [
    "Practice makes progress every day.",
    "Learning new skills can be enjoyable.",
    "A computer helps us solve many problems.",
    "Python is a popular programming language.",
    "Keep learning and build something useful."
  ],

  numbers: [
    "1234567890",
    "20261234567890",
    "9876543210 1234567890"
  ],

  symbols: [
    "! @ # $ % ^ & * ( )",
    "+ - = _ / ? : ; . ,",
    "< > { } [ ] ( ) \" '"
  ],

  speed: [
    "Typing speed improves with regular practice.",
    "Accuracy is important when typing quickly."
  ],

  accuracy: [
    "Carefully type every character in this sentence.",
    "Focus on accuracy before increasing your speed."
  ],

  code: [
    "print('Hello World')",
    "for i in range(5):",
    "if number > 10:",
    "name = 'Gameplay2'"
  ]

};

function startTypingGame(id) {

  const mode = gameInformation[id].mode;

  const texts = typingTexts[mode] || typingTexts.sentence;

  const target = texts[
    Math.floor(Math.random() * texts.length)
  ];

  const timeLimit =
    mode === "speed" ? 30 : 60;

  gameState = {
    target,
    startTime: null,
    timeLeft: timeLimit,
    timeLimit,
    finished: false
  };

  gameArea.innerHTML = `
    <h3 class="game-question">${gameTitle.textContent}</h3>

    <p class="game-score">
      Time: <span id="typingTime">${timeLimit}</span> seconds
    </p>

    <div class="typing-target"
      style="
        background:var(--surface-2);
        padding:20px;
        border:1px solid var(--border);
        border-radius:12px;
        font-size:19px;
        font-weight:700;
        text-align:center;
        overflow-wrap:anywhere;
        margin:20px 0;
      ">
      ${escapeHTML(target)}
    </div>

    <textarea
      id="typingInput"
      class="game-input"
      rows="3"
      placeholder="Start typing here..."
      autocomplete="off"
      autocorrect="off"
      spellcheck="false"
      style="min-height:100px;resize:vertical;"
    ></textarea>

    <p class="game-score" id="typingResult">
      Start typing to begin.
    </p>

    <div style="text-align:center">
      <button class="btn btn-primary" id="restartTyping">
        Restart Practice
      </button>
    </div>
  `;

  const input = document.getElementById("typingInput");

  input.focus();

  input.addEventListener("input", () => {

    if (gameState.finished) return;

    if (!gameState.startTime) {

      gameState.startTime = Date.now();

      gameTimer = setInterval(() => {

        gameState.timeLeft--;

        const timeElement =
          document.getElementById("typingTime");

        if (timeElement) {
          timeElement.textContent = gameState.timeLeft;
        }

        if (gameState.timeLeft <= 0) {
          finishTypingGame();
        }

      }, 1000);

    }

    const typed = input.value;

    let correct = 0;

    for (let i = 0; i < typed.length; i++) {

      if (typed[i] === target[i]) {
        correct++;
      }

    }

    const accuracy = typed.length
      ? Math.round((correct / typed.length) * 100)
      : 100;

    const result = document.getElementById("typingResult");

    result.textContent =
      `Correct characters: ${correct} | Accuracy: ${accuracy}%`;

    if (typed === target) {
      finishTypingGame();
    }

  });

  document.getElementById("restartTyping").addEventListener(
    "click",
    () => startTypingGame(id)
  );

}

function finishTypingGame() {

  if (gameState.finished) return;

  gameState.finished = true;

  stopGameTimer();

  const input = document.getElementById("typingInput");

  if (!input) return;

  input.disabled = true;

  const target = gameState.target;
  const typed = input.value;

  let correct = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correct++;
  }

  const accuracy = typed.length
    ? Math.round(correct / typed.length * 100)
    : 0;

  const elapsed = Math.max(
    1,
    (Date.now() - gameState.startTime) / 1000
  );

  const wpm = Math.round(
    (typed.length / 5) / (elapsed / 60)
  );

  const result = document.getElementById("typingResult");

  result.innerHTML = `
    <strong>Practice completed!</strong><br>
    Accuracy: ${accuracy}%<br>
    Speed: ${wpm} WPM
  `;

}


/* =========================================
   8. MEMORY MATCH
========================================= */

function startMemoryGame() {

  const symbols = [
    "🍎", "🚀", "💻", "⭐",
    "🎮", "🌍", "⚡", "📚"
  ];

  const cards = [...symbols, ...symbols];

  cards.sort(() => Math.random() - 0.5);

  gameState = {
    cards,
    selected: [],
    matched: [],
    moves: 0,
    locked: false
  };

  gameArea.innerHTML = `
    <h3 class="game-question">Find all matching pairs!</h3>

    <p class="game-score">
      Moves: <span id="memoryMoves">0</span>
    </p>

    <div id="memoryBoard"
      style="
        display:grid;
        grid-template-columns:repeat(4,1fr);
        gap:10px;
        max-width:500px;
        margin:20px auto;
      ">
      ${cards.map((card, index) => `
        <button
          class="memory-card"
          data-index="${index}"
          style="
            min-height:65px;
            background:var(--surface-2);
            border:1px solid var(--border);
            border-radius:10px;
            color:var(--text);
            font-size:25px;
          "
        >?</button>
      `).join("")}
    </div>

    <p class="game-feedback" id="memoryResult"></p>

    <div style="text-align:center">
      <button class="btn btn-primary" id="restartMemory">
        Restart Game
      </button>
    </div>
  `;

  document.querySelectorAll(".memory-card").forEach(card => {

    card.addEventListener("click", () => {

      const index = Number(card.dataset.index);

      if (
        gameState.locked ||
        gameState.matched.includes(index) ||
        gameState.selected.includes(index)
      ) return;

      card.textContent = cards[index];

      gameState.selected.push(index);

      if (gameState.selected.length === 2) {

        gameState.moves++;

        document.getElementById("memoryMoves").textContent =
          gameState.moves;

        const [first, second] = gameState.selected;

        if (cards[first] === cards[second]) {

          gameState.matched.push(first, second);
          gameState.selected = [];

          if (gameState.matched.length === cards.length) {
            document.getElementById("memoryResult").textContent =
              `Excellent! You matched all pairs in ${gameState.moves} moves.`;
          }

        } else {

          gameState.locked = true;

          setTimeout(() => {

            const firstCard =
              document.querySelector(`[data-index="${first}"]`);

            const secondCard =
              document.querySelector(`[data-index="${second}"]`);

            if (firstCard) firstCard.textContent = "?";
            if (secondCard) secondCard.textContent = "?";

            gameState.selected = [];
            gameState.locked = false;

          }, 800);

        }

      }

    });

  });

  document.getElementById("restartMemory").addEventListener(
    "click",
    startMemoryGame
  );

}


/* =========================================
   9. QUICK MATH
========================================= */

function startMathGame() {

  gameState = {
    score: 0,
    question: 0,
    answer: 0,
    total: 10
  };

  showMathQuestion();

}

function showMathQuestion() {

  if (gameState.question >= gameState.total) {

    gameArea.innerHTML = `
      <h3 class="game-question">Math Challenge Completed!</h3>

      <p class="game-score">
        Your score: ${gameState.score} / ${gameState.total}
      </p>

      <div style="text-align:center">
        <button class="btn btn-primary" id="restartMath">
          Play Again
        </button>
      </div>
    `;

    document.getElementById("restartMath").onclick =
      startMathGame;

    return;
  }

  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;

  const operations = ["+", "-", "*"];
  const operation =
    operations[Math.floor(Math.random() * operations.length)];

  let answer;

  if (operation === "+") answer = a + b;
  if (operation === "-") answer = a - b;
  if (operation === "*") answer = a * b;

  gameState.answer = answer;

  gameArea.innerHTML = `
    <p class="game-score">
      Question ${gameState.question + 1} of ${gameState.total}
      | Score: ${gameState.score}
    </p>

    <h3 class="game-question">
      ${a} ${operation} ${b} = ?
    </h3>

    <input
      type="number"
      id="mathAnswer"
      class="game-input"
      placeholder="Enter your answer"
    >

    <div style="text-align:center">
      <button class="btn btn-primary" id="checkMath">
        Check Answer
      </button>
    </div>

    <p class="game-feedback" id="mathFeedback"></p>
  `;

  const input = document.getElementById("mathAnswer");

  input.focus();

  function checkAnswer() {

    if (input.value.trim() === "") return;

    const feedback =
      document.getElementById("mathFeedback");

    if (Number(input.value) === gameState.answer) {

      gameState.score++;

      feedback.textContent = "Correct! Well done.";

    } else {

      feedback.textContent =
        `Not quite. Correct answer: ${gameState.answer}`;

    }

    gameState.question++;

    setTimeout(showMathQuestion, 900);

  }

  document.getElementById("checkMath").onclick =
    checkAnswer;

  input.addEventListener("keydown", event => {

    if (event.key === "Enter") {
      checkAnswer();
    }

  });

}


/* =========================================
   10. SHORTCUT MASTER
========================================= */

const shortcuts = [

  ["Ctrl + C", "Copy"],
  ["Ctrl + V", "Paste"],
  ["Ctrl + X", "Cut"],
  ["Ctrl + Z", "Undo"],
  ["Ctrl + S", "Save"],
  ["Ctrl + A", "Select All"],
  ["Ctrl + P", "Print"],
  ["Ctrl + F", "Find"],
  ["Alt + Tab", "Switch between open apps"],
  ["Ctrl + Shift + Esc", "Open Task Manager"]

];

function startShortcutGame() {

  gameState = {
    score: 0,
    question: 0
  };

  showShortcutQuestion();

}

function showShortcutQuestion() {

  if (gameState.question >= 10) {

    gameArea.innerHTML = `
      <h3 class="game-question">Shortcut Practice Finished!</h3>
      <p class="game-score">
        Score: ${gameState.score} / 10
      </p>

      <div style="text-align:center">
        <button class="btn btn-primary" id="restartShortcut">
          Play Again
        </button>
      </div>
    `;

    document.getElementById("restartShortcut").onclick =
      startShortcutGame;

    return;
  }

  const item =
    shortcuts[Math.floor(Math.random() * shortcuts.length)];

  gameArea.innerHTML = `
    <p class="game-score">
      Question ${gameState.question + 1} / 10
      | Score: ${gameState.score}
    </p>

    <h3 class="game-question">
      What does ${item[0]} do?
    </h3>

    <input
      class="game-input"
      id="shortcutAnswer"
      placeholder="Type the function..."
    >

    <div style="text-align:center">
      <button class="btn btn-primary" id="checkShortcut">
        Check Answer
      </button>
    </div>

    <p class="game-feedback" id="shortcutFeedback"></p>
  `;

  const input = document.getElementById("shortcutAnswer");

  function checkShortcut() {

    if (!input.value.trim()) return;

    const correct =
      input.value.toLowerCase().trim() ===
      item[1].toLowerCase();

    if (correct) {

      gameState.score++;

      document.getElementById("shortcutFeedback").textContent =
        "Correct!";

    } else {

      document.getElementById("shortcutFeedback").textContent =
        `Answer: ${item[1]}`;

    }

    gameState.question++;

    setTimeout(showShortcutQuestion, 1100);

  }

  document.getElementById("checkShortcut").onclick =
    checkShortcut;

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") checkShortcut();
  });

}


/* =========================================
   11. GENERAL QUIZ
========================================= */

function startQuizGame(questions) {

  gameState = {
    score: 0,
    question: 0,
    questions
  };

  showQuizQuestion();

}

function showQuizQuestion() {

  const questions = gameState.questions;

  if (gameState.question >= questions.length) {

    gameArea.innerHTML = `
      <h3 class="game-question">Quiz Completed!</h3>

      <p class="game-score">
        Your score: ${gameState.score} / ${questions.length}
      </p>

      <div style="text-align:center">
        <button class="btn btn-primary" id="restartQuiz">
          Try Again
        </button>
      </div>
    `;

    document.getElementById("restartQuiz").onclick = () => {
      startQuizGame(questions);
    };

    return;
  }

  const question = questions[gameState.question];

  gameArea.innerHTML = `
    <p class="game-score">
      Question ${gameState.question + 1} / ${questions.length}
      | Score: ${gameState.score}
    </p>

    <h3 class="game-question">
      ${escapeHTML(question[0])}
    </h3>

    <div class="game-options">
      ${question[1].map((option, index) => `
        <button class="game-option" data-answer="${index}">
          ${escapeHTML(option)}
        </button>
      `).join("")}
    </div>

    <p class="game-feedback" id="quizFeedback"></p>
  `;

  document.querySelectorAll("[data-answer]").forEach(button => {

    button.addEventListener("click", () => {

      const selected = Number(button.dataset.answer);

      const correct = selected === question[2];

      if (correct) {
        gameState.score++;
      }

      document.querySelectorAll("[data-answer]").forEach(
        item => item.disabled = true
      );

      document.getElementById("quizFeedback").textContent =
        correct
          ? "Correct answer!"
          : `Correct answer: ${question[1][question[2]]}`;

      gameState.question++;

      setTimeout(showQuizQuestion, 1100);

    });

  });

}


/* =========================================
   12. BINARY PRACTICE
========================================= */

function startBinaryGame(id) {

  gameState = {
    score: 0,
    question: 0,
    total: 10
  };

  showBinaryQuestion(id);

}

function showBinaryQuestion(id) {

  if (gameState.question >= gameState.total) {

    gameArea.innerHTML = `
      <h3 class="game-question">Challenge Completed!</h3>

      <p class="game-score">
        Score: ${gameState.score} / ${gameState.total}
      </p>

      <div style="text-align:center">
        <button class="btn btn-primary" id="restartBinary">
          Play Again
        </button>
      </div>
    `;

    document.getElementById("restartBinary").onclick =
      () => startBinaryGame(id);

    return;

  }

  let question = "";
  let answer = "";

  const number = Math.floor(Math.random() * 30) + 1;

  if (id === "binary-basics") {

    const binary = number.toString(2);

    question = `What is decimal ${number} in binary?`;
    answer = binary;

  }

  else if (id === "binary-decimal") {

    const binary = number.toString(2);

    question = `Convert binary ${binary} into decimal.`;
    answer = String(number);

  }

  else if (id === "decimal-binary") {

    question = `Convert decimal ${number} into binary.`;
    answer = number.toString(2);

  }

  else if (id === "binary-hex") {

    const hex = number.toString(16).toUpperCase();

    question = `Convert binary ${number.toString(2)} into hexadecimal.`;
    answer = hex;

  }

  else if (id === "binary-addition") {

    const a = Math.floor(Math.random() * 15) + 1;
    const b = Math.floor(Math.random() * 15) + 1;

    question =
      `${a.toString(2)} + ${b.toString(2)} = ? (Binary)`;

    answer = (a + b).toString(2);

  }

  gameState.answer = answer;

  gameArea.innerHTML = `
    <p class="game-score">
      Question ${gameState.question + 1} / ${gameState.total}
      | Score: ${gameState.score}
    </p>

    <h3 class="game-question">
      ${escapeHTML(question)}
    </h3>

    <input
      id="binaryAnswer"
      class="game-input"
      placeholder="Enter your answer"
      autocomplete="off"
    >

    <div style="text-align:center">
      <button class="btn btn-primary" id="checkBinary">
        Check Answer
      </button>
    </div>

    <p class="game-feedback" id="binaryFeedback"></p>
  `;

  const input = document.getElementById("binaryAnswer");

  function checkBinary() {

    if (!input.value.trim()) return;

    const userAnswer = input.value.trim().toUpperCase();

    if (userAnswer === gameState.answer) {

      gameState.score++;

      document.getElementById("binaryFeedback").textContent =
        "Correct answer!";

    } else {

      document.getElementById("binaryFeedback").textContent =
        `Correct answer: ${gameState.answer}`;

    }

    gameState.question++;

    setTimeout(() => showBinaryQuestion(id), 1100);

  }

  document.getElementById("checkBinary").onclick =
    checkBinary;

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") checkBinary();
  });

}


/* =========================================
   13. PYTHON CHALLENGES
========================================= */

const pythonChallenges = {

  "python-basics": {
    description: "Print your name and a welcome message.",
    code: `name = "Player"

print("Welcome to Python!")
print("My name is", name)`
  },

  "python-conditions": {
    description: "Check whether a number is positive, negative or zero.",
    code: `number = 10

if number > 0:
    print("Positive")
elif number < 0:
    print("Negative")
else:
    print("Zero")`
  },

  "python-loops": {
    description: "Print numbers from 1 to 10.",
    code: `for number in range(1, 11):
    print(number)`
  },

  "python-numbers": {
    description: "Check whether a number is prime.",
    code: `number = 17

if number < 2:
    print("Not prime")
else:
    is_prime = True

    for i in range(2, number):
        if number % i == 0:
            is_prime = False
            break

    if is_prime:
        print("Prime number")
    else:
        print("Not prime")`
  },

  "python-strings": {
    description: "Explore Python string methods.",
    code: `text = "gameplay2"

print(text.upper())
print(text.capitalize())
print(len(text))
print(text.replace("2", " 2"))`
  },

  "python-lists": {
    description: "Create a list and explore its elements.",
    code: `numbers = [10, 20, 30, 40]

numbers.append(50)

print(numbers)
print("First:", numbers[0])
print("Length:", len(numbers))`
  },

  "python-challenges": {
    description: "Create a program to reverse a word.",
    code: `word = "python"

reversed_word = word[::-1]

print("Original:", word)
print("Reversed:", reversed_word)`
  }

};

function showPythonChallenge(id) {

  const challenge = pythonChallenges[id];

  if (!challenge) return;

  gameArea.innerHTML = `
    <h3 class="game-question">
      ${escapeHTML(gameTitle.textContent)}
    </h3>

    <p>${escapeHTML(challenge.description)}</p>

    <div style="
      background:var(--surface-2);
      border:1px solid var(--border);
      border-radius:12px;
      padding:18px;
      margin:20px 0;
    ">
      <p style="font-weight:800;color:var(--cyan-bright)">
        CHALLENGE INSTRUCTIONS
      </p>

      <p>Read the task, inspect the example and try changing the code.</p>
    </div>

    <button class="btn btn-primary" id="loadPythonChallenge">
      Load in Python Editor →
    </button>

    <button class="btn btn-outline" id="runChallenge">
      Run Example
    </button>

    <p class="game-feedback" id="challengeFeedback"></p>
  `;

  document.getElementById("loadPythonChallenge").onclick = () => {

    pythonCode.value = challenge.code;

    closeGameModal();

    document.getElementById("python").scrollIntoView({
      behavior: "smooth"
    });

    pythonCode.focus();

  };

  document.getElementById("runChallenge").onclick = async () => {

    pythonCode.value = challenge.code;

    document.getElementById("challengeFeedback").textContent =
      "Running Python example...";

    try {

      const output = await executePython(challenge.code);

      document.getElementById("challengeFeedback").textContent =
        output || "Program completed.";

    } catch (error) {

      document.getElementById("challengeFeedback").textContent =
        error.message;

    }

  };

}


/* =========================================
   14. PYTHON RUNTIME
========================================= */

function loadPythonRuntime() {

  if (pyodideInstance) {
    return Promise.resolve(pyodideInstance);
  }

  if (pyodideLoading) {
    return pyodideLoading;
  }

  pyodideLoading = new Promise((resolve, reject) => {

    if (typeof window.loadPyodide === "function") {

      window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
      }).then(instance => {

        pyodideInstance = instance;
        resolve(instance);

      }).catch(reject);

      return;

    }

    const script = document.createElement("script");

    script.src =
      "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";

    script.onload = async () => {

      try {

        const instance = await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
        });

        pyodideInstance = instance;

        resolve(instance);

      } catch (error) {
        reject(error);
      }

    };

    script.onerror = () => {
      reject(new Error("Could not load Python runtime. Check your internet connection."));
    };

    document.head.appendChild(script);

  });

  return pyodideLoading;

}


async function executePython(code) {

  const pyodide = await loadPythonRuntime();

  let output = "";
  let errorOutput = "";

  pyodide.setStdout({
    batched: text => {
      output += text + "\n";
    }
  });

  pyodide.setStderr({
    batched: text => {
      errorOutput += text + "\n";
    }
  });

  // Basic interactive input() support using browser prompt.
  let inputQueue = [];

  pyodide.setStdin({
    stdin: () => {

      if (inputQueue.length === 0) {

        const answer = prompt("Python input() needs a value:");

        if (answer === null) {
          return 0;
        }

        inputQueue = (answer + "\n").split("").map(
          character => character.charCodeAt(0)
        );

      }

      return inputQueue.shift() ?? 0;

    }
  });

  try {

    await pyodide.runPythonAsync(code);

  } catch (error) {

    errorOutput += error.message;

  }

  return output + (errorOutput ? "\n" + errorOutput : "");

}


/* =========================================
   15. PYTHON EDITOR BUTTONS
========================================= */

if (runPython) {

  runPython.addEventListener("click", async () => {

    const code = pythonCode.value;

    if (!code.trim()) {

      pythonOutput.textContent =
        "Please write some Python code first.";

      return;

    }

    runPython.disabled = true;
    runPython.textContent = "Loading Python...";

    pythonStatus.textContent = "LOADING";

    pythonOutput.textContent =
      "Preparing Python runtime. The first load may take a little time...";

    try {

      const output = await executePython(code);

      pythonOutput.textContent =
        output.trim() || "Program completed successfully. No output.";

      pythonStatus.textContent = "FINISHED";

    } catch (error) {

      pythonOutput.textContent =
        "Error: " + error.message;

      pythonStatus.textContent = "ERROR";

    } finally {

      runPython.disabled = false;
      runPython.textContent = "▶ Run Code";

    }

  });

}

if (clearPython) {

  clearPython.addEventListener("click", () => {

    pythonCode.value = "";
    pythonOutput.textContent =
      "Your program output will appear here.";

    pythonStatus.textContent = "READY";

    pythonCode.focus();

  });

}


/* =========================================
   16. PYTHON TAB KEY SUPPORT
========================================= */

if (pythonCode) {

  pythonCode.addEventListener("keydown", event => {

    if (event.key === "Tab") {

      event.preventDefault();

      const start = pythonCode.selectionStart;
      const end = pythonCode.selectionEnd;

      pythonCode.value =
        pythonCode.value.substring(0, start) +
        "    " +
        pythonCode.value.substring(end);

      pythonCode.selectionStart =
        pythonCode.selectionEnd = start + 4;

    }

  });

}


/* =========================================
   17. HTML ESCAPE HELPER
========================================= */

function escapeHTML(value) {

  return String(value).replace(/[&<>"']/g, character => {

    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return replacements[character];

  });

}


/* =========================================
   18. STARTUP
========================================= */

console.log("GAMEPLAY2 JavaScript loaded successfully.");

