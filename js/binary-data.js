
/* =========================================
   GAMEPLAY2 - BINARY & NUMBER SYSTEM DATA
   200 Practice Questions
========================================= */

(function () {
  "use strict";

  const questions = [];

  function add(category, difficulty, question, options, answer, hint) {
    questions.push({
      id: questions.length + 1,
      category,
      difficulty,
      question,
      options,
      answer,
      hint
    });
  }

  // =====================================
  // BINARY SYSTEM - 40 QUESTIONS
  // =====================================

  const binary = [
    ["What is the binary representation of decimal 1?", ["0","1","10","11"], "1"],
    ["What is the binary representation of decimal 2?", ["10","11","01","100"], "10"],
    ["What is the binary representation of decimal 3?", ["10","11","100","101"], "11"],
    ["What is the binary representation of decimal 4?", ["100","101","110","111"], "100"],
    ["What is the binary representation of decimal 5?", ["101","100","110","111"], "101"],
    ["What is the binary representation of decimal 6?", ["101","110","111","100"], "110"],
    ["What is the binary representation of decimal 7?", ["110","111","100","101"], "111"],
    ["What is the binary representation of decimal 8?", ["1000","1001","1010","1111"], "1000"],
    ["What is the binary representation of decimal 9?", ["1000","1001","1010","1100"], "1001"],
    ["What is the binary representation of decimal 10?", ["1010","1001","1100","1110"], "1010"],
    ["What is the decimal value of binary 10?", ["1","2","3","4"], "2"],
    ["What is the decimal value of binary 11?", ["2","3","4","5"], "3"],
    ["What is the decimal value of binary 100?", ["2","3","4","5"], "4"],
    ["What is the decimal value of binary 101?", ["4","5","6","7"], "5"],
    ["What is the decimal value of binary 110?", ["5","6","7","8"], "6"],
    ["What is the decimal value of binary 111?", ["6","7","8","9"], "7"],
    ["What is the decimal value of binary 1000?", ["7","8","9","10"], "8"],
    ["What is the decimal value of binary 1001?", ["8","9","10","11"], "9"],
    ["What is the decimal value of binary 1010?", ["9","10","11","12"], "10"],
    ["What is the decimal value of binary 1111?", ["14","15","16","17"], "15"],
    ["How many digits are used in binary?", ["2","8","10","16"], "2"],
    ["Which digits are used in binary?", ["0 and 1","1 and 2","0 to 7","0 to 9"], "0 and 1"],
    ["What is the base of binary number system?", ["2","8","10","16"], "2"],
    ["What is the binary value of decimal zero?", ["0","1","10","11"], "0"],
    ["What is binary 10000 in decimal?", ["8","12","16","20"], "16"],
    ["What is binary 1011 in decimal?", ["9","10","11","12"], "11"],
    ["What is binary 1100 in decimal?", ["10","11","12","13"], "12"],
    ["What is binary 1101 in decimal?", ["11","12","13","14"], "13"],
    ["What is binary 1110 in decimal?", ["12","13","14","15"], "14"],
    ["What is binary 1001 in decimal?", ["7","8","9","10"], "9"],
    ["What is 1 + 1 in binary?", ["10","11","1","0"], "10"],
    ["What is 10 + 1 in binary?", ["10","11","100","101"], "11"],
    ["What is 10 + 10 in binary?", ["10","11","100","101"], "100"],
    ["What is 11 + 1 in binary?", ["10","11","100","101"], "100"],
    ["What is 100 + 1 in binary?", ["101","110","111","1000"], "101"],
    ["What is 101 + 1 in binary?", ["101","110","111","1000"], "110"],
    ["What is 111 + 1 in binary?", ["111","1000","1001","1010"], "1000"],
    ["What is 1000 + 1 in binary?", ["1001","1010","1100","1111"], "1001"],
    ["How many bits are in one byte?", ["4","8","16","32"], "8"],
    ["What does MSB mean?", ["Most Significant Bit","Main System Byte","Minimum Storage Bit","Memory Size Base"], "Most Significant Bit"]
  ];

  binary.forEach((q, i) => {
    add("binary", i < 14 ? "easy" : i < 28 ? "medium" : "hard",
      q[0], q[1], q[2], "Think about powers of 2.");
  });

  // =====================================
  // DECIMAL SYSTEM - 30 QUESTIONS
  // =====================================

  const decimal = [
    ["What is the base of decimal number system?", ["2","8","10","16"], "10"],
    ["Which digits are used in decimal?", ["0 to 7","0 and 1","0 to 9","1 to 10"], "0 to 9"],
    ["What is the place value of 5 in 352?", ["5","50","500","5000"], "50"],
    ["What is 25 + 15?", ["30","35","40","45"], "40"],
    ["What is 100 - 45?", ["45","50","55","65"], "55"],
    ["What is 12 × 5?", ["50","55","60","65"], "60"],
    ["What is 81 ÷ 9?", ["7","8","9","10"], "9"],
    ["What is the value of 10 to the power 2?", ["10","20","100","1000"], "100"],
    ["What is the value of 10 to the power 3?", ["100","500","1000","10000"], "1000"],
    ["Which number comes after 999?", ["998","1000","1001","990"], "1000"],
    ["What is the decimal value of 2 × 10 + 3?", ["20","21","23","32"], "23"],
    ["What is 75 + 25?", ["90","95","100","110"], "100"],
    ["What is 144 ÷ 12?", ["10","11","12","14"], "12"],
    ["What is 15 × 4?", ["45","50","60","65"], "60"],
    ["What is 200 - 125?", ["65","70","75","85"], "75"],
    ["How many digits are in decimal system?", ["2","8","10","16"], "10"],
    ["What is the place value of 7 in 725?", ["7","70","700","7000"], "700"],
    ["What is the place value of 4 in 348?", ["4","40","400","4000"], "40"],
    ["What is 999 + 1?", ["100","1000","9999","1010"], "1000"],
    ["What is 500 ÷ 10?", ["5","10","50","100"], "50"],
    ["What is 25 × 8?", ["100","150","200","250"], "200"],
    ["What is 360 ÷ 12?", ["20","25","30","35"], "30"],
    ["What is 125 + 375?", ["400","450","500","550"], "500"],
    ["What is 1000 - 250?", ["650","700","750","850"], "750"],
    ["What is 16 × 16?", ["128","196","256","512"], "256"],
    ["What is 625 ÷ 25?", ["20","25","30","35"], "25"],
    ["What is 2 to the power 5?", ["16","25","32","64"], "32"],
    ["What is 3 to the power 3?", ["9","18","27","36"], "27"],
    ["What is the square root of 144?", ["10","11","12","14"], "12"],
    ["What is the square of 15?", ["125","200","225","250"], "225"]
  ];

  decimal.forEach((q, i) => {
    add("decimal", i < 10 ? "easy" : i < 20 ? "medium" : "hard",
      q[0], q[1], q[2], "Use decimal place values.");
  });

  // =====================================
  // OCTAL SYSTEM - 30 QUESTIONS
  // =====================================

  const octal = [
    ["What is the base of octal system?", ["2","8","10","16"], "8"],
    ["Which digits are used in octal?", ["0 to 7","0 to 8","0 to 9","1 to 8"], "0 to 7"],
    ["What is octal 10 in decimal?", ["8","10","16","2"], "8"],
    ["What is octal 7 in decimal?", ["6","7","8","9"], "7"],
    ["What is octal 11 in decimal?", ["8","9","10","11"], "9"],
    ["What is octal 12 in decimal?", ["9","10","11","12"], "10"],
    ["What is octal 13 in decimal?", ["10","11","12","13"], "11"],
    ["What is octal 14 in decimal?", ["11","12","13","14"], "12"],
    ["What is octal 15 in decimal?", ["12","13","14","15"], "13"],
    ["What is octal 17 in decimal?", ["14","15","16","17"], "15"],
    ["What is decimal 8 in octal?", ["8","10","11","12"], "10"],
    ["What is decimal 9 in octal?", ["10","11","12","13"], "11"],
    ["What is decimal 16 in octal?", ["16","20","21","22"], "20"],
    ["What is decimal 24 in octal?", ["24","30","31","32"], "30"],
    ["What is decimal 32 in octal?", ["32","40","41","42"], "40"],
    ["What is octal 20 in decimal?", ["8","16","20","24"], "16"],
    ["What is octal 21 in decimal?", ["16","17","18","21"], "17"],
    ["What is octal 25 in decimal?", ["19","20","21","25"], "21"],
    ["What is octal 30 in decimal?", ["24","30","32","36"], "24"],
    ["What is octal 40 in decimal?", ["32","40","48","64"], "32"],
    ["What is octal 100 in decimal?", ["64","100","128","256"], "64"],
    ["What is decimal 64 in octal?", ["64","80","100","110"], "100"],
    ["What is decimal 72 in octal?", ["100","110","120","90"], "110"],
    ["What is decimal 15 in octal?", ["15","16","17","20"], "17"],
    ["What is decimal 31 in octal?", ["35","36","37","40"], "37"],
    ["What is octal 77 in decimal?", ["49","56","63","64"], "63"],
    ["What is octal 50 in decimal?", ["40","45","50","55"], "40"],
    ["What is octal 123 in decimal?", ["81","82","83","84"], "83"],
    ["What is octal 200 in decimal?", ["128","200","256","512"], "128"],
    ["What is octal 777 in decimal?", ["511","512","777","1023"], "511"]
  ];

  octal.forEach((q, i) => {
    add("octal", i < 10 ? "easy" : i < 20 ? "medium" : "hard",
      q[0], q[1], q[2], "Remember that octal uses powers of 8.");
  });

  // =====================================
  // HEXADECIMAL SYSTEM - 30 QUESTIONS
  // =====================================

  const hexadecimal = [
    ["What is the base of hexadecimal system?", ["2","8","10","16"], "16"],
    ["Which letters are used in hexadecimal?", ["A to F","G to L","A to Z","X to Z"], "A to F"],
    ["What is hexadecimal A in decimal?", ["8","9","10","11"], "10"],
    ["What is hexadecimal B in decimal?", ["10","11","12","13"], "11"],
    ["What is hexadecimal C in decimal?", ["11","12","13","14"], "12"],
    ["What is hexadecimal D in decimal?", ["12","13","14","15"], "13"],
    ["What is hexadecimal E in decimal?", ["13","14","15","16"], "14"],
    ["What is hexadecimal F in decimal?", ["14","15","16","17"], "15"],
    ["What is decimal 16 in hexadecimal?", ["10","11","16","20"], "10"],
    ["What is decimal 17 in hexadecimal?", ["10","11","12","17"], "11"],
    ["What is hexadecimal 10 in decimal?", ["10","16","20","8"], "16"],
    ["What is hexadecimal 11 in decimal?", ["16","17","18","19"], "17"],
    ["What is hexadecimal 1A in decimal?", ["24","25","26","27"], "26"],
    ["What is hexadecimal 1F in decimal?", ["30","31","32","33"], "31"],
    ["What is hexadecimal 20 in decimal?", ["20","30","32","40"], "32"],
    ["What is decimal 26 in hexadecimal?", ["1A","1B","20","2A"], "1A"],
    ["What is decimal 31 in hexadecimal?", ["1D","1E","1F","20"], "1F"],
    ["What is decimal 32 in hexadecimal?", ["1F","20","21","22"], "20"],
    ["What is decimal 255 in hexadecimal?", ["FF","FE","F0","100"], "FF"],
    ["What is hexadecimal FF in decimal?", ["225","250","255","256"], "255"],
    ["What is hexadecimal 100 in decimal?", ["100","128","256","512"], "256"],
    ["What is decimal 10 in hexadecimal?", ["A","B","C","10"], "A"],
    ["What is decimal 15 in hexadecimal?", ["E","F","10","15"], "F"],
    ["What is decimal 20 in hexadecimal?", ["10","14","20","1A"], "14"],
    ["What is hexadecimal 2A in decimal?", ["40","41","42","43"], "42"],
    ["What is hexadecimal 2F in decimal?", ["45","46","47","48"], "47"],
    ["What is hexadecimal 3C in decimal?", ["58","59","60","61"], "60"],
    ["What is hexadecimal 40 in decimal?", ["40","48","64","80"], "64"],
    ["What is hexadecimal 7F in decimal?", ["126","127","128","255"], "127"],
    ["What is hexadecimal ABC in decimal?", ["2738","2748","2758","2768"], "2748"]
  ];

  hexadecimal.forEach((q, i) => {
    add("hexadecimal", i < 10 ? "easy" : i < 20 ? "medium" : "hard",
      q[0], q[1], q[2], "Remember A=10, B=11, C=12, D=13, E=14, F=15.");
  });

  // =====================================
  // NUMBER CONVERSION - 40 QUESTIONS
  // =====================================

  const conversion = [
    ["Convert decimal 2 to binary.", ["10","11","100","101"], "10"],
    ["Convert decimal 5 to binary.", ["100","101","110","111"], "101"],
    ["Convert decimal 8 to binary.", ["1000","1001","1010","1111"], "1000"],
    ["Convert decimal 12 to binary.", ["1010","1011","1100","1101"], "1100"],
    ["Convert decimal 15 to binary.", ["1101","1110","1111","10000"], "1111"],
    ["Convert decimal 20 to binary.", ["10100","10101","11000","10010"], "10100"],
    ["Convert decimal 25 to binary.", ["11001","11010","11100","10101"], "11001"],
    ["Convert decimal 30 to binary.", ["11110","11100","11010","10000"], "11110"],
    ["Convert binary 101 to decimal.", ["4","5","6","7"], "5"],
    ["Convert binary 1111 to decimal.", ["14","15","16","17"], "15"],
    ["Convert binary 10000 to decimal.", ["8","12","16","20"], "16"],
    ["Convert binary 11001 to decimal.", ["24","25","26","27"], "25"],
    ["Convert decimal 8 to octal.", ["8","10","11","12"], "10"],
    ["Convert decimal 16 to octal.", ["10","16","20","21"], "20"],
    ["Convert decimal 32 to octal.", ["32","40","42","44"], "40"],
    ["Convert decimal 64 to octal.", ["64","80","100","110"], "100"],
    ["Convert octal 10 to decimal.", ["8","10","16","20"], "8"],
    ["Convert octal 20 to decimal.", ["8","16","20","24"], "16"],
    ["Convert octal 100 to decimal.", ["32","64","100","128"], "64"],
    ["Convert octal 77 to decimal.", ["49","56","63","64"], "63"],
    ["Convert decimal 10 to hexadecimal.", ["A","B","10","F"], "A"],
    ["Convert decimal 15 to hexadecimal.", ["E","F","10","15"], "F"],
    ["Convert decimal 16 to hexadecimal.", ["10","11","16","20"], "10"],
    ["Convert decimal 255 to hexadecimal.", ["EF","FE","FF","100"], "FF"],
    ["Convert hexadecimal A to decimal.", ["8","9","10","11"], "10"],
    ["Convert hexadecimal F to decimal.", ["14","15","16","17"], "15"],
    ["Convert hexadecimal 10 to decimal.", ["10","16","20","32"], "16"],
    ["Convert hexadecimal FF to decimal.", ["250","254","255","256"], "255"],
    ["Convert binary 11111111 to hexadecimal.", ["EF","FE","FF","100"], "FF"],
    ["Convert binary 1010 to hexadecimal.", ["A","B","10","F"], "A"],
    ["Convert binary 1000 to octal.", ["8","10","11","12"], "10"],
    ["Convert binary 111 to octal.", ["7","10","11","12"], "7"],
    ["Convert octal 10 to binary.", ["1000","1001","1010","1110"], "1000"],
    ["Convert hexadecimal A to binary.", ["1001","1010","1011","1100"], "1010"],
    ["Convert hexadecimal F to binary.", ["1101","1110","1111","10000"], "1111"],
    ["Convert decimal 100 to hexadecimal.", ["54","64","6A","100"], "64"],
    ["Convert decimal 100 to binary.", ["1100100","1100010","1010100","1110000"], "1100100"],
    ["Convert decimal 50 to octal.", ["52","60","62","64"], "62"],
    ["Convert decimal 75 to hexadecimal.", ["4A","4B","4C","50"], "4B"],
    ["Convert binary 1000000 to decimal.", ["32","48","64","128"], "64"]
  ];

  conversion.forEach((q, i) => {
    add("conversion", i < 14 ? "easy" : i < 28 ? "medium" : "hard",
      q[0], q[1], q[2], "Convert using the correct base.");
  });

  // =====================================
  // MIXED CHALLENGE - 30 QUESTIONS
  // =====================================

  const mixed = [
    ["Which number system is used internally by computers?", ["Binary","Decimal","Octal","Roman"], "Binary"],
    ["What is the binary value of decimal 16?", ["1000","10000","10100","11000"], "10000"],
    ["Which number system has base 8?", ["Binary","Decimal","Octal","Hexadecimal"], "Octal"],
    ["Which number system has base 16?", ["Binary","Decimal","Octal","Hexadecimal"], "Hexadecimal"],
    ["How many bits make one byte?", ["4","8","16","32"], "8"],
    ["What is the decimal value of binary 1010?", ["8","9","10","11"], "10"],
    ["What is the decimal value of octal 10?", ["8","10","16","20"], "8"],
    ["What is the decimal value of hexadecimal A?", ["9","10","11","12"], "10"],
    ["Which digit is not valid in binary?", ["0","1","2","Both 0 and 1"], "2"],
    ["Which digit is not valid in octal?", ["0","5","7","8"], "8"],
    ["Which letter represents decimal 15 in hexadecimal?", ["D","E","F","A"], "F"],
    ["What is 1111 in binary equal to in decimal?", ["13","14","15","16"], "15"],
    ["What is 10000000 in binary equal to?", ["64","100","128","256"], "128"],
    ["What is 1 KB traditionally equal to in bytes?", ["100","512","1024","2048"], "1024"],
    ["What does LSB mean?", ["Least Significant Bit","Large Storage Byte","Last System Base","Low Signal Bit"], "Least Significant Bit"],
    ["What is binary 101 + 10?", ["110","111","1000","1010"], "111"],
    ["What is binary 110 + 10?", ["111","1000","1001","1010"], "1000"],
    ["What is hexadecimal 1F in decimal?", ["29","30","31","32"], "31"],
    ["What is octal 17 in decimal?", ["13","14","15","16"], "15"],
    ["What is decimal 255 in binary?", ["11111110","11111111","10000000","11110000"], "11111111"],
    ["What is decimal 64 in binary?", ["100000","1000000","10000000","1100000"], "1000000"],
    ["What is decimal 128 in hexadecimal?", ["70","80","88","100"], "80"],
    ["Which base uses digits 0 and 1?", ["2","8","10","16"], "2"],
    ["How many symbols are used in hexadecimal?", ["8","10","12","16"], "16"],
    ["What is the binary value of decimal 31?", ["11110","11111","10000","10111"], "11111"],
    ["What is the decimal value of hexadecimal 20?", ["20","30","32","40"], "32"],
    ["What is the decimal value of octal 77?", ["49","56","63","64"], "63"],
    ["What is 1 + 1 + 1 in binary?", ["10","11","100","101"], "11"],
    ["Which is the largest value represented by one hexadecimal digit?", ["9","10","14","15"], "15"],
    ["What is binary 100000 in decimal?", ["16","24","32","64"], "32"]
  ];

  mixed.forEach((q, i) => {
    add("mixed", i < 10 ? "easy" : i < 20 ? "medium" : "hard",
      q[0], q[1], q[2], "Think about the number system's base.");
  });

  // =====================================
  // PUBLIC DATA API
  // =====================================

  window.GAMEPLAY2_BINARY_DATA = {
    questions,
    totalQuestions: questions.length,

    getQuestions(category = "all", difficulty = "all") {
      return questions.filter(q =>
        (category === "all" || q.category === category) &&
        (difficulty === "all" || q.difficulty === difficulty)
      );
    },

    getCategoryCount(category) {
      return questions.filter(q => q.category === category).length;
    },

    valid: questions.length === 200
  };

})();
