
/* ==========================================
   GAMEPLAY2 - SHORTCUT MASTER QUESTION BANK
   File: js/shortcuts-data.js
   Total: 200 Questions
========================================== */

(function () {
    "use strict";

    // Format: [difficulty, question, correctAnswer]

    const database = {

        // ==================================
        // WINDOWS SHORTCUTS - 50 QUESTIONS
        // ==================================

        windows: [

            // EASY - 17
            ["easy", "Which shortcut copies selected content?", "Ctrl + C"],
            ["easy", "Which shortcut pastes copied content?", "Ctrl + V"],
            ["easy", "Which shortcut cuts selected content?", "Ctrl + X"],
            ["easy", "Which shortcut selects all content?", "Ctrl + A"],
            ["easy", "Which shortcut saves a file in most applications?", "Ctrl + S"],
            ["easy", "Which shortcut undoes the last action?", "Ctrl + Z"],
            ["easy", "Which shortcut redoes an action in many applications?", "Ctrl + Y"],
            ["easy", "Which shortcut opens the Print dialog?", "Ctrl + P"],
            ["easy", "Which shortcut opens an existing file in many applications?", "Ctrl + O"],
            ["easy", "Which shortcut creates a new document in many applications?", "Ctrl + N"],
            ["easy", "Which shortcut closes the active application window?", "Alt + F4"],
            ["easy", "Which shortcut switches between open applications?", "Alt + Tab"],
            ["easy", "Which shortcut opens File Explorer?", "Win + E"],
            ["easy", "Which shortcut locks a Windows computer?", "Win + L"],
            ["easy", "Which shortcut shows the desktop?", "Win + D"],
            ["easy", "Which shortcut opens the Run dialog?", "Win + R"],
            ["easy", "Which key usually deletes the character to the left of the cursor?", "Backspace"],

            // MEDIUM - 17
            ["medium", "Which shortcut opens Task Manager directly?", "Ctrl + Shift + Esc"],
            ["medium", "Which shortcut opens Windows Settings?", "Win + I"],
            ["medium", "Which shortcut opens Windows Search?", "Win + S"],
            ["medium", "Which shortcut opens the Quick Link menu?", "Win + X"],
            ["medium", "Which shortcut opens clipboard history when enabled?", "Win + V"],
            ["medium", "Which shortcut opens the emoji panel?", "Win + ."],
            ["medium", "Which shortcut opens the Action Center on Windows 10?", "Win + A"],
            ["medium", "Which shortcut opens the notification panel in Windows 11?", "Win + N"],
            ["medium", "Which shortcut opens the Windows widgets board?", "Win + W"],
            ["medium", "Which shortcut opens the Project display options?", "Win + P"],
            ["medium", "Which shortcut opens the Connect quick action?", "Win + K"],
            ["medium", "Which shortcut opens the accessibility settings?", "Win + U"],
            ["medium", "Which shortcut opens the Xbox Game Bar?", "Win + G"],
            ["medium", "Which shortcut opens the Windows security screen?", "Ctrl + Alt + Delete"],
            ["medium", "Which shortcut minimizes all windows?", "Win + M"],
            ["medium", "Which shortcut restores minimized windows on the desktop?", "Win + Shift + M"],
            ["medium", "Which shortcut opens the desktop task view?", "Win + Tab"],

            // HARD - 16
            ["hard", "Which shortcut snaps the active window to the left?", "Win + Left Arrow"],
            ["hard", "Which shortcut snaps the active window to the right?", "Win + Right Arrow"],
            ["hard", "Which shortcut maximizes the active window?", "Win + Up Arrow"],
            ["hard", "Which shortcut minimizes the active window?", "Win + Down Arrow"],
            ["hard", "Which shortcut moves a window to the left monitor?", "Win + Shift + Left Arrow"],
            ["hard", "Which shortcut moves a window to the right monitor?", "Win + Shift + Right Arrow"],
            ["hard", "Which shortcut creates a new virtual desktop?", "Win + Ctrl + D"],
            ["hard", "Which shortcut closes the current virtual desktop?", "Win + Ctrl + F4"],
            ["hard", "Which shortcut moves to the previous virtual desktop?", "Win + Ctrl + Left Arrow"],
            ["hard", "Which shortcut moves to the next virtual desktop?", "Win + Ctrl + Right Arrow"],
            ["hard", "Which shortcut starts screen recording through Xbox Game Bar?", "Win + Alt + R"],
            ["hard", "Which shortcut takes a screenshot of a selected area?", "Win + Shift + S"],
            ["hard", "Which shortcut opens the Windows magnifier?", "Win + Plus (+)"],
            ["hard", "Which shortcut turns the magnifier off?", "Win + Esc"],
            ["hard", "Which shortcut opens the voice typing panel?", "Win + H"],
            ["hard", "Which shortcut refreshes the active window in File Explorer?", "F5"]
        ],

        // ==================================
        // BROWSER SHORTCUTS - 50 QUESTIONS
        // ==================================

        browser: [

            // EASY - 17
            ["easy", "Which shortcut opens a new browser tab?", "Ctrl + T"],
            ["easy", "Which shortcut closes the current browser tab?", "Ctrl + W"],
            ["easy", "Which shortcut reopens the last closed tab?", "Ctrl + Shift + T"],
            ["easy", "Which shortcut refreshes the current webpage?", "Ctrl + R"],
            ["easy", "Which shortcut opens browser history?", "Ctrl + H"],
            ["easy", "Which shortcut opens the Downloads page in many browsers?", "Ctrl + J"],
            ["easy", "Which shortcut bookmarks the current webpage?", "Ctrl + D"],
            ["easy", "Which shortcut opens a new browser window?", "Ctrl + N"],
            ["easy", "Which shortcut focuses the browser address bar?", "Ctrl + L"],
            ["easy", "Which shortcut searches for text on the current webpage?", "Ctrl + F"],
            ["easy", "Which shortcut prints the current webpage?", "Ctrl + P"],
            ["easy", "Which shortcut zooms in on a webpage?", "Ctrl + Plus (+)"],
            ["easy", "Which shortcut zooms out on a webpage?", "Ctrl + Minus (-)"],
            ["easy", "Which shortcut resets webpage zoom to default?", "Ctrl + 0"],
            ["easy", "Which shortcut opens the browser menu in many browsers?", "Alt + F"],
            ["easy", "Which key usually scrolls down a webpage?", "Space"],
            ["easy", "Which key usually scrolls up a webpage?", "Shift + Space"],

            // MEDIUM - 17
            ["medium", "Which shortcut opens a new incognito window in Chrome on Windows?", "Ctrl + Shift + N"],
            ["medium", "Which shortcut switches to the next browser tab?", "Ctrl + Tab"],
            ["medium", "Which shortcut switches to the previous browser tab?", "Ctrl + Shift + Tab"],
            ["medium", "Which shortcut selects the first browser tab?", "Ctrl + 1"],
            ["medium", "Which shortcut selects the fifth browser tab?", "Ctrl + 5"],
            ["medium", "Which shortcut selects the last browser tab?", "Ctrl + 9"],
            ["medium", "Which shortcut opens the browser's address bar in a new tab?", "Alt + Enter"],
            ["medium", "Which shortcut opens the link in a new background tab in many browsers?", "Ctrl + Click"],
            ["medium", "Which shortcut opens a link in a new window in many browsers?", "Shift + Click"],
            ["medium", "Which shortcut moves to the previous page?", "Alt + Left Arrow"],
            ["medium", "Which shortcut moves to the next page in history?", "Alt + Right Arrow"],
            ["medium", "Which shortcut stops loading a webpage?", "Esc"],
            ["medium", "Which shortcut reloads a webpage while bypassing the cache in Chrome?", "Ctrl + Shift + R"],
            ["medium", "Which shortcut opens the browser's bookmarks manager in Chrome?", "Ctrl + Shift + O"],
            ["medium", "Which shortcut opens the browser's task manager in Chrome?", "Shift + Esc"],
            ["medium", "Which shortcut opens the browser's developer tools in Chrome?", "Ctrl + Shift + J"],
            ["medium", "Which shortcut opens the page source in many browsers?", "Ctrl + U"],

            // HARD - 16
            ["hard", "Which shortcut opens the browser's developer tools in many browsers?", "F12"],
            ["hard", "Which shortcut opens the browser's JavaScript console in Chrome?", "Ctrl + Shift + J"],
            ["hard", "Which shortcut opens the browser's elements inspection tool?", "Ctrl + Shift + C"],
            ["hard", "Which shortcut opens the browser's print preview through printing?", "Ctrl + P"],
            ["hard", "Which shortcut moves focus to the browser toolbar?", "F6"],
            ["hard", "Which shortcut moves focus to the next frame or pane in some browsers?", "F6"],
            ["hard", "Which shortcut opens the browser's find bar?", "Ctrl + F"],
            ["hard", "Which shortcut opens the browser's page information in Firefox?", "Ctrl + I"],
            ["hard", "Which shortcut opens the browser's private window in Firefox on Windows?", "Ctrl + Shift + P"],
            ["hard", "Which shortcut opens the browser's extensions page in Chrome?", "Ctrl + Shift + A"],
            ["hard", "Which shortcut opens the browser's bookmarks bar focus in Chrome?", "Ctrl + Shift + B"],
            ["hard", "Which shortcut opens the browser's saved passwords manager in Chrome?", "Ctrl + Shift + O"],
            ["hard", "Which shortcut moves focus to the address bar and selects its contents?", "Ctrl + L"],
            ["hard", "Which shortcut reloads the current page in most browsers?", "F5"],
            ["hard", "Which shortcut opens the browser's home page in many browsers?", "Alt + Home"],
            ["hard", "Which shortcut closes the current browser window?", "Alt + F4"]
        ],

        // ==================================
        // TEXT EDITING - 50 QUESTIONS
        // ==================================

        editing: [

            // EASY - 17
            ["easy", "Which shortcut makes selected text bold in many editors?", "Ctrl + B"],
            ["easy", "Which shortcut makes selected text italic?", "Ctrl + I"],
            ["easy", "Which shortcut underlines selected text?", "Ctrl + U"],
            ["easy", "Which shortcut aligns text to the left in many word processors?", "Ctrl + L"],
            ["easy", "Which shortcut centers text in many word processors?", "Ctrl + E"],
            ["easy", "Which shortcut aligns text to the right?", "Ctrl + R"],
            ["easy", "Which shortcut justifies text in many word processors?", "Ctrl + J"],
            ["easy", "Which shortcut finds text in a document?", "Ctrl + F"],
            ["easy", "Which shortcut replaces text in many editors?", "Ctrl + H"],
            ["easy", "Which shortcut saves the current document?", "Ctrl + S"],
            ["easy", "Which shortcut selects the entire document?", "Ctrl + A"],
            ["easy", "Which shortcut copies selected text?", "Ctrl + C"],
            ["easy", "Which shortcut pastes text?", "Ctrl + V"],
            ["easy", "Which shortcut cuts selected text?", "Ctrl + X"],
            ["easy", "Which shortcut undoes the last edit?", "Ctrl + Z"],
            ["easy", "Which shortcut redoes an edit in many editors?", "Ctrl + Y"],
            ["easy", "Which shortcut opens the spelling and grammar check in Microsoft Word?", "F7"],

            // MEDIUM - 17
            ["medium", "Which shortcut moves the cursor to the beginning of the line?", "Home"],
            ["medium", "Which shortcut moves the cursor to the end of the line?", "End"],
            ["medium", "Which shortcut moves the cursor to the beginning of a document?", "Ctrl + Home"],
            ["medium", "Which shortcut moves the cursor to the end of a document?", "Ctrl + End"],
            ["medium", "Which shortcut selects text one character to the right?", "Shift + Right Arrow"],
            ["medium", "Which shortcut selects text one character to the left?", "Shift + Left Arrow"],
            ["medium", "Which shortcut selects text to the end of the line?", "Shift + End"],
            ["medium", "Which shortcut selects text to the beginning of the line?", "Shift + Home"],
            ["medium", "Which shortcut moves the cursor one word to the right?", "Ctrl + Right Arrow"],
            ["medium", "Which shortcut moves the cursor one word to the left?", "Ctrl + Left Arrow"],
            ["medium", "Which shortcut selects the next word?", "Ctrl + Shift + Right Arrow"],
            ["medium", "Which shortcut selects the previous word?", "Ctrl + Shift + Left Arrow"],
            ["medium", "Which shortcut inserts a page break in Microsoft Word?", "Ctrl + Enter"],
            ["medium", "Which shortcut inserts a hyperlink in many Office applications?", "Ctrl + K"],
            ["medium", "Which shortcut opens the font dialog in Microsoft Word?", "Ctrl + D"],
            ["medium", "Which shortcut increases font size in many Office applications?", "Ctrl + Shift + >"],
            ["medium", "Which shortcut decreases font size in many Office applications?", "Ctrl + Shift + <"],

            // HARD - 16
            ["hard", "Which shortcut changes text to uppercase in Microsoft Word?", "Shift + F3"],
            ["hard", "Which shortcut applies subscript in Microsoft Word?", "Ctrl + ="],
            ["hard", "Which shortcut applies superscript in Microsoft Word?", "Ctrl + Shift + +"],
            ["hard", "Which shortcut applies single line spacing in Microsoft Word?", "Ctrl + 1"],
            ["hard", "Which shortcut applies double line spacing in Microsoft Word?", "Ctrl + 2"],
            ["hard", "Which shortcut applies 1.5 line spacing in Microsoft Word?", "Ctrl + 5"],
            ["hard", "Which shortcut creates a hanging indent in Microsoft Word?", "Ctrl + T"],
            ["hard", "Which shortcut reduces a paragraph indent in Microsoft Word?", "Ctrl + Shift + M"],
            ["hard", "Which shortcut applies the Heading 1 style in Microsoft Word?", "Ctrl + Alt + 1"],
            ["hard", "Which shortcut applies the Heading 2 style in Microsoft Word?", "Ctrl + Alt + 2"],
            ["hard", "Which shortcut applies the Normal style in Microsoft Word?", "Ctrl + Shift + N"],
            ["hard", "Which shortcut inserts a comment in Microsoft Word?", "Ctrl + Alt + M"],
            ["hard", "Which shortcut opens the Navigation pane in Microsoft Word?", "Ctrl + F"],
            ["hard", "Which shortcut moves to the next spelling or grammar error in Word?", "Alt + F7"],
            ["hard", "Which shortcut inserts the current date in Microsoft Word?", "Alt + Shift + D"],
            ["hard", "Which shortcut inserts the current time in Microsoft Word?", "Alt + Shift + T"]
        ],

        // ==================================
        // GENERAL SHORTCUTS - 50 QUESTIONS
        // ==================================

        general: [

            // EASY - 17
            ["easy", "Which shortcut opens a new file or document in many applications?", "Ctrl + N"],
            ["easy", "Which shortcut opens an existing file?", "Ctrl + O"],
            ["easy", "Which shortcut saves a file?", "Ctrl + S"],
            ["easy", "Which shortcut prints a document?", "Ctrl + P"],
            ["easy", "Which shortcut closes the current document or tab in many applications?", "Ctrl + W"],
            ["easy", "Which shortcut selects all items?", "Ctrl + A"],
            ["easy", "Which shortcut copies selected items?", "Ctrl + C"],
            ["easy", "Which shortcut pastes copied items?", "Ctrl + V"],
            ["easy", "Which shortcut cuts selected items?", "Ctrl + X"],
            ["easy", "Which shortcut undoes the last action?", "Ctrl + Z"],
            ["easy", "Which shortcut redoes the last undone action in many applications?", "Ctrl + Y"],
            ["easy", "Which shortcut opens the Help section in many applications?", "F1"],
            ["easy", "Which key cancels many current operations or dialogs?", "Esc"],
            ["easy", "Which key often confirms a selected action or dialog?", "Enter"],
            ["easy", "Which key deletes the selected item in many applications?", "Delete"],
            ["easy", "Which key moves the cursor to the next field in a form?", "Tab"],
            ["easy", "Which key moves the cursor to the previous field in a form?", "Shift + Tab"],

            // MEDIUM - 17
            ["medium", "Which shortcut switches between open applications in Windows?", "Alt + Tab"],
            ["medium", "Which shortcut closes the active application window?", "Alt + F4"],
            ["medium", "Which shortcut opens Task Manager directly?", "Ctrl + Shift + Esc"],
            ["medium", "Which shortcut opens the Windows security screen?", "Ctrl + Alt + Delete"],
            ["medium", "Which shortcut opens File Explorer?", "Win + E"],
            ["medium", "Which shortcut locks the computer?", "Win + L"],
            ["medium", "Which shortcut opens the Run dialog?", "Win + R"],
            ["medium", "Which shortcut opens the Start menu?", "Win"],
            ["medium", "Which shortcut opens Windows Search?", "Win + S"],
            ["medium", "Which shortcut opens Windows Settings?", "Win + I"],
            ["medium", "Which shortcut takes a screenshot of the entire screen to the clipboard?", "PrtScn"],
            ["medium", "Which shortcut takes a screenshot and saves it to a file in Windows?", "Win + PrtScn"],
            ["medium", "Which shortcut opens the clipboard history when enabled?", "Win + V"],
            ["medium", "Which shortcut opens the emoji panel in Windows?", "Win + ."],
            ["medium", "Which shortcut opens the Windows Quick Link menu?", "Win + X"],
            ["medium", "Which shortcut opens the Windows task view?", "Win + Tab"],
            ["medium", "Which shortcut refreshes the active window in many applications?", "F5"],

            // HARD - 16
            ["hard", "Which shortcut creates a new virtual desktop in Windows?", "Win + Ctrl + D"],
            ["hard", "Which shortcut closes the current virtual desktop?", "Win + Ctrl + F4"],
            ["hard", "Which shortcut switches to the next virtual desktop?", "Win + Ctrl + Right Arrow"],
            ["hard", "Which shortcut switches to the previous virtual desktop?", "Win + Ctrl + Left Arrow"],
            ["hard", "Which shortcut snaps a window to the left side of the screen?", "Win + Left Arrow"],
            ["hard", "Which shortcut snaps a window to the right side of the screen?", "Win + Right Arrow"],
            ["hard", "Which shortcut maximizes the active window?", "Win + Up Arrow"],
            ["hard", "Which shortcut minimizes the active window?", "Win + Down Arrow"],
            ["hard", "Which shortcut moves a window to the monitor on the left?", "Win + Shift + Left Arrow"],
            ["hard", "Which shortcut moves a window to the monitor on the right?", "Win + Shift + Right Arrow"],
            ["hard", "Which shortcut opens the Windows magnifier?", "Win + Plus (+)"],
            ["hard", "Which shortcut closes the Windows magnifier?", "Win + Esc"],
            ["hard", "Which shortcut opens Windows voice typing?", "Win + H"],
            ["hard", "Which shortcut opens the Windows widgets board?", "Win + W"],
            ["hard", "Which shortcut opens the Windows Game Bar?", "Win + G"],
            ["hard", "Which shortcut starts or stops recording with Xbox Game Bar?", "Win + Alt + R"]
        ]

    };

    // ==================================
    // BUILD QUESTION BANK
    // ==================================

    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    const allQuestions = [];

    Object.entries(database).forEach(([category, items]) => {

        items.forEach(([difficulty, question, answer], index) => {

            const otherAnswers = items
                .map(item => item[2])
                .filter(value => value !== answer);

            const uniqueAnswers = [...new Set(otherAnswers)];

            const wrongOptions = shuffle(uniqueAnswers).slice(0, 3);

            const options = shuffle([
                answer,
                ...wrongOptions
            ]);

            allQuestions.push({
                id: `${category}-${index + 1}`,
                category,
                difficulty,
                question,
                answer,
                options
            });

        });

    });

    // ==================================
    // VALIDATION
    // ==================================

    const expectedCounts = {
        windows: 50,
        browser: 50,
        editing: 50,
        general: 50
    };

    let valid = true;

    Object.entries(expectedCounts).forEach(([category, expected]) => {

        const actual = database[category].length;

        if (actual !== expected) {
            console.error(
                `Shortcut Master: ${category} has ${actual} questions; expected ${expected}.`
            );

            valid = false;
        }

    });

    if (allQuestions.length !== 200) {
        console.error(
            `Shortcut Master: Total ${allQuestions.length} questions found; expected 200.`
        );

        valid = false;
    }

    // ==================================
    // PUBLIC DATABASE
    // ==================================

    window.GAMEPLAY2_SHORTCUT_DATA = {
        totalQuestions: allQuestions.length,
        categories: database,
        questions: allQuestions,
        valid,

        getQuestions: function (category = "all", difficulty = "all") {

            return shuffle(
                allQuestions.filter(question => {

                    const categoryMatch =
                        category === "all" ||
                        question.category === category;

                    const difficultyMatch =
                        difficulty === "all" ||
                        question.difficulty === difficulty;

                    return categoryMatch && difficultyMatch;

                })
            );

        }
    };

    console.info(
        `Gameplay2 Shortcut Master: ${allQuestions.length} questions loaded.`,
        window.GAMEPLAY2_SHORTCUT_DATA
    );

})();
