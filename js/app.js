
/* =========================================
   GAMEPLAY2 - MAIN APPLICATION
   Home Page Controller
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. MOBILE MENU
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        document.addEventListener("click", event => {

            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* =====================================
       2. DARK / LIGHT THEME
    ===================================== */

    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("gameplay2-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    function updateThemeButton() {

        if (!themeToggle) return;

        const isLight = document.body.classList.contains("light-theme");

        themeToggle.textContent = isLight ? "☀️ Light" : "🌙 Dark";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );

    }

    updateThemeButton();

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("light-theme");

            const newTheme = document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

            localStorage.setItem("gameplay2-theme", newTheme);

            updateThemeButton();

        });

    }


    /* =====================================
       3. SOUND SETTING
    ===================================== */

    const soundToggle = document.getElementById("soundToggle");

    let soundEnabled =
        localStorage.getItem("gameplay2-sound") !== "off";

    function updateSoundButton() {

        if (!soundToggle) return;

        soundToggle.textContent = soundEnabled
            ? "🔊 Sound On"
            : "🔇 Sound Off";

        soundToggle.setAttribute(
            "aria-pressed",
            String(soundEnabled)
        );

    }

    updateSoundButton();

    if (soundToggle) {

        soundToggle.addEventListener("click", () => {

            soundEnabled = !soundEnabled;

            localStorage.setItem(
                "gameplay2-sound",
                soundEnabled ? "on" : "off"
            );

            updateSoundButton();

        });

    }

    // Shared sound setting for future game pages.
    window.GAMEPLAY2 = window.GAMEPLAY2 || {};

    window.GAMEPLAY2.isSoundEnabled = () => soundEnabled;

    window.GAMEPLAY2.playTone = (frequency = 600, duration = 100) => {

        if (!soundEnabled) return;

        try {

            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) return;

            const audioContext = new AudioContextClass();
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(0.08, audioContext.currentTime);

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                audioContext.currentTime + duration / 1000
            );

            oscillator.connect(gain);
            gain.connect(audioContext.destination);

            oscillator.start();
            oscillator.stop(audioContext.currentTime + duration / 1000);

            oscillator.onended = () => audioContext.close();

        } catch (error) {

            console.warn("Sound could not be played:", error);

        }

    };


    /* =====================================
       4. ONLINE / OFFLINE STATUS
    ===================================== */

    const connectionTitle =
        document.getElementById("connectionTitle");

    const connectionMessage =
        document.getElementById("connectionMessage");

    const connectionIndicator =
        document.getElementById("connectionIndicator");

    function updateConnectionStatus() {

        const online = navigator.onLine;

        if (connectionTitle) {
            connectionTitle.textContent = online
                ? "You are online"
                : "You are offline";
        }

        if (connectionMessage) {
            connectionMessage.textContent = online
                ? "Internet connection is available."
                : "Offline mode. Cached activities may still work.";
        }

        if (connectionIndicator) {

            connectionIndicator.textContent = online
                ? "● Online"
                : "● Offline";

            connectionIndicator.classList.toggle("offline", !online);
            connectionIndicator.classList.toggle("online", online);

        }

    }

    window.addEventListener("online", updateConnectionStatus);
    window.addEventListener("offline", updateConnectionStatus);

    updateConnectionStatus();


    /* =====================================
       5. CURRENT YEAR
    ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       6. PWA INSTALL BUTTON
    ===================================== */

    const installButton =
        document.getElementById("installButton");

    const installButtonMain =
        document.getElementById("installButtonMain");

    let deferredInstallPrompt = null;

    const installButtons = [
        installButton,
        installButtonMain
    ].filter(Boolean);

    function showInstallButtons(show) {

        installButtons.forEach(button => {

            button.hidden = !show;

        });

    }

    showInstallButtons(false);

    window.addEventListener("beforeinstallprompt", event => {

        event.preventDefault();

        deferredInstallPrompt = event;

        showInstallButtons(true);

    });

    async function installApp() {

        if (deferredInstallPrompt) {

            deferredInstallPrompt.prompt();

            await deferredInstallPrompt.userChoice;

            deferredInstallPrompt = null;

            showInstallButtons(false);

            return;

        }

        // Fallback instructions for browsers without install prompt.
        alert(
            "To install Gameplay2, open your browser menu and select " +
            "'Install app' or 'Add to Home screen'."
        );

    }

    installButtons.forEach(button => {

        button.addEventListener("click", installApp);

    });

    window.addEventListener("appinstalled", () => {

        deferredInstallPrompt = null;

        showInstallButtons(false);

    });


    /* =====================================
       7. SERVICE WORKER REGISTRATION
    ===================================== */

    if ("serviceWorker" in navigator) {

        window.addEventListener("load", async () => {

            try {

                await navigator.serviceWorker.register("./sw.js");

            } catch (error) {

                console.error(
                    "Service Worker registration failed:",
                    error
                );

            }

        });

    }


    /* =====================================
       8. GLOBAL SETTINGS
    ===================================== */

    window.GAMEPLAY2.settings = {

        getTheme: () => localStorage.getItem("gameplay2-theme") || "dark",

        getSound: () => soundEnabled,

        setSound: value => {

            soundEnabled = Boolean(value);

            localStorage.setItem(
                "gameplay2-sound",
                soundEnabled ? "on" : "off"
            );

            updateSoundButton();

        }

    };

    console.log("Gameplay2 initialized successfully.");

});
