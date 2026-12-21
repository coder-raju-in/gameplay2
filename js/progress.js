
/* =========================================
   GAMEPLAY2 - MY PROGRESS
   Local Device Progress Dashboard
   Final Fixed Version
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  "use strict";

  // ---------------------------------------
  // STORAGE READER
  // ---------------------------------------

  function readStorage(keys) {
    for (const key of keys) {
      try {
        const raw = localStorage.getItem(key);

        if (!raw) continue;

        const data = JSON.parse(raw);

        if (
          data &&
          typeof data === "object" &&
          !Array.isArray(data)
        ) {
          return data;
        }

      } catch (error) {
        console.warn("Could not read progress:", key);
      }
    }

    return {};
  }

  function numberValue(data, names, fallback = 0) {
    for (const name of names) {
      const value = data[name];

      if (
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        const number = Number(value);

        if (Number.isFinite(number)) {
          return number;
        }
      }
    }

    return fallback;
  }

  function textValue(data, names, fallback = "-") {
    for (const name of names) {
      const value = data[name];

      if (
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        return String(value);
      }
    }

    return fallback;
  }

  function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value;
    }
  }

  function formatTime(value) {
    if (
      value === "-" ||
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "-";
    }

    const seconds = Number(value);

    if (!Number.isFinite(seconds)) {
      return String(value);
    }

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  }

  function getGamesPlayed(data) {
    return numberValue(
      data,
      [
        "gamesPlayed",
        "sessionsPlayed",
        "totalGamesPlayed",
        "sessions"
      ],
      0
    );
  }

  // ---------------------------------------
  // LOAD GAME DATA
  // ---------------------------------------

  const typing = readStorage([
    "gameplay2-typing-progress-v1"
  ]);

  const memory = readStorage([
    "gameplay2-memory-progress-v1"
  ]);

  const math = readStorage([
    "gameplay2-math-progress-v1",
    "gameplay2-math-progress-v2"
  ]);

  const shortcut = readStorage([
    "gameplay2-shortcut-progress-v2",
    "gameplay2-shortcut-progress-v1"
  ]);

  const computer = readStorage([
    "gameplay2-computer-progress-v1"
  ]);

  const binary = readStorage([
    "gameplay2-binary-progress-v2"
  ]);

  // ---------------------------------------
  // TYPING MASTER PRO
  // ---------------------------------------

  const typingWPM = numberValue(
    typing,
    ["bestWPM", "bestWpm", "wpm"]
  );

  const typingCPM = numberValue(
    typing,
    ["bestCPM", "bestCpm", "cpm"]
  );

  const typingAccuracy = numberValue(
    typing,
    ["bestAccuracy", "accuracy"]
  );

  const typingBestScore = numberValue(
    typing,
    ["bestScore", "score"]
  );

  setText("typingBestWPM", typingWPM);
  setText("typingBestCPM", typingCPM);
  setText("typingAccuracy", typingAccuracy + "%");
  setText("typingBestScore", typingBestScore);

  // ---------------------------------------
  // MEMORY MATCH
  // ---------------------------------------

  const memoryBestScore = numberValue(
    memory,
    ["bestScore"]
  );

  const memoryBestMoves = numberValue(
    memory,
    ["bestMoves", "minimumMoves"]
  );

  const memoryBestTime = textValue(
    memory,
    ["bestTime", "fastestTime"]
  );

  const memoryLastScore = numberValue(
    memory,
    ["lastScore"]
  );

  setText("memoryBestScore", memoryBestScore);

  setText(
    "memoryBestMoves",
    memoryBestMoves > 0 ? memoryBestMoves : "-"
  );

  setText(
    "memoryBestTime",
    formatTime(memoryBestTime)
  );

  setText("memoryLastScore", memoryLastScore);

  // ---------------------------------------
  // QUICK MATH
  // ---------------------------------------

  const mathBestScore = numberValue(
    math,
    ["bestScore"]
  );

  const mathLastScore = numberValue(
    math,
    ["lastScore"]
  );

  const mathCorrect = numberValue(
    math,
    ["lastCorrect", "correct"]
  );

  const mathWrong = numberValue(
    math,
    ["lastWrong", "wrong"]
  );

  setText("mathBestScore", mathBestScore);
  setText("mathLastScore", mathLastScore);
  setText("mathCorrect", mathCorrect);
  setText("mathWrong", mathWrong);

  // ---------------------------------------
  // SHORTCUT MASTER
  // ---------------------------------------

  const shortcutBestScore = numberValue(
    shortcut,
    ["bestScore"]
  );

  const shortcutLastScore = numberValue(
    shortcut,
    ["lastScore"]
  );

  const shortcutCorrect = numberValue(
    shortcut,
    ["lastCorrect", "correct"]
  );

  const shortcutWrong = numberValue(
    shortcut,
    ["lastWrong", "wrong"]
  );

  setText("shortcutBestScore", shortcutBestScore);
  setText("shortcutLastScore", shortcutLastScore);
  setText("shortcutCorrect", shortcutCorrect);
  setText("shortcutWrong", shortcutWrong);

  // ---------------------------------------
  // COMPUTER PRACTICE
  // ---------------------------------------

  const computerBestScore = numberValue(
    computer,
    ["bestScore"]
  );

  const computerLastScore = numberValue(
    computer,
    ["lastScore"]
  );

  const computerCorrect = numberValue(
    computer,
    ["lastCorrect", "correct"]
  );

  const computerWrong = numberValue(
    computer,
    ["lastWrong", "wrong"]
  );

  setText("computerBestScore", computerBestScore);
  setText("computerLastScore", computerLastScore);
  setText("computerCorrect", computerCorrect);
  setText("computerWrong", computerWrong);

  // ---------------------------------------
  // BINARY & NUMBER SYSTEM
  // ---------------------------------------

  const binaryBestScore = numberValue(
    binary,
    ["bestScore"]
  );

  const binaryLastScore = numberValue(
    binary,
    ["lastScore"]
  );

  const binaryCorrect = numberValue(
    binary,
    ["lastCorrect", "correct"]
  );

  const binaryWrong = numberValue(
    binary,
    ["lastWrong", "wrong"]
  );

  setText("binaryBestScore", binaryBestScore);
  setText("binaryLastScore", binaryLastScore);
  setText("binaryCorrect", binaryCorrect);
  setText("binaryWrong", binaryWrong);

  // ---------------------------------------
  // OVERALL SUMMARY
  // ---------------------------------------

  const games = [
    typing,
    memory,
    math,
    shortcut,
    computer,
    binary
  ];

  const bestScores = [
    typingBestScore,
    memoryBestScore,
    mathBestScore,
    shortcutBestScore,
    computerBestScore,
    binaryBestScore
  ];

  // Count activities with saved data.

  const activitiesStarted = games.filter(data => {
    return Object.keys(data).length > 0;
  }).length;

  // Combined best score.

  const totalBestScore = bestScores.reduce(
    (total, score) => total + score,
    0
  );

  // Total completed sessions.

  const totalGamesPlayed = games.reduce(
    (total, data) => {
      return total + getGamesPlayed(data);
    },
    0
  );

  setText("totalGamesPlayed", totalGamesPlayed);
  setText("totalBestScore", totalBestScore);
  setText(
    "activitiesStarted",
    activitiesStarted + " / 6"
  );

  // ---------------------------------------
  // FOOTER YEAR
  // ---------------------------------------

  setText(
    "currentYear",
    new Date().getFullYear()
  );

  console.log(
    "Gameplay2 Progress Dashboard Loaded Successfully"
  );

});
