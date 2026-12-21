
/* ==========================================
   GAMEPLAY2 - COMPUTER PRACTICE DATABASE
   File: js/computer-data.js
   Total: 200 Questions
========================================== */

(function () {
    "use strict";

    const database = {

        // ==================================
        // HARDWARE - 40 QUESTIONS
        // ==================================

        hardware: [
            // EASY - 14
            ["easy", "What is the main processing unit of a computer?", "CPU"],
            ["easy", "Which device is used to type text?", "Keyboard"],
            ["easy", "Which device displays visual output?", "Monitor"],
            ["easy", "Which device is commonly used to move the pointer?", "Mouse"],
            ["easy", "Which component is known as the brain of the computer?", "CPU"],
            ["easy", "What does RAM stand for?", "Random Access Memory"],
            ["easy", "Which device prints documents on paper?", "Printer"],
            ["easy", "Which device is used to scan paper documents?", "Scanner"],
            ["easy", "Which component stores data permanently?", "Storage drive"],
            ["easy", "Which hardware is used to listen to computer audio?", "Speakers"],
            ["easy", "Which device captures your voice?", "Microphone"],
            ["easy", "Which component supplies power to a desktop PC?", "Power Supply Unit"],
            ["easy", "Which device is used to connect a computer to a wired network?", "Network Interface Card"],
            ["easy", "Which part of a computer displays images and videos?", "Monitor"],

            // MEDIUM - 13
            ["medium", "What does ROM stand for?", "Read Only Memory"],
            ["medium", "Which memory loses its data when power is turned off?", "RAM"],
            ["medium", "Which storage device generally has no moving mechanical parts?", "SSD"],
            ["medium", "What does GPU stand for?", "Graphics Processing Unit"],
            ["medium", "Which motherboard component holds the CPU?", "CPU Socket"],
            ["medium", "What is the main purpose of a computer cooling fan?", "To remove heat"],
            ["medium", "Which port commonly carries digital video and audio?", "HDMI"],
            ["medium", "Which connector is commonly used for modern USB devices?", "USB Type-C"],
            ["medium", "Which hardware component provides wireless network connectivity?", "Wi-Fi Adapter"],
            ["medium", "What is the function of a heat sink?", "Dissipate heat"],
            ["medium", "Which unit is commonly used to measure processor clock speed?", "Hertz"],
            ["medium", "What does HDD stand for?", "Hard Disk Drive"],
            ["medium", "Which component connects the main hardware parts together?", "Motherboard"],

            // HARD - 13
            ["hard", "What does BIOS stand for?", "Basic Input/Output System"],
            ["hard", "What does UEFI stand for?", "Unified Extensible Firmware Interface"],
            ["hard", "Which memory is commonly used for CPU cache?", "SRAM"],
            ["hard", "Which memory technology is commonly used in modern system RAM?", "DRAM"],
            ["hard", "What does NVMe stand for?", "Non-Volatile Memory Express"],
            ["hard", "Which interface is commonly used by modern NVMe SSDs?", "PCIe"],
            ["hard", "What does SATA stand for?", "Serial ATA"],
            ["hard", "What is the purpose of CMOS memory in traditional PC firmware setups?", "Store firmware settings"],
            ["hard", "Which component converts AC power into DC power in a desktop PC?", "Power Supply Unit"],
            ["hard", "What does ECC memory help detect and correct?", "Memory errors"],
            ["hard", "What does RAID stand for?", "Redundant Array of Independent Disks"],
            ["hard", "Which bus standard is commonly used for graphics cards?", "PCI Express"],
            ["hard", "What is the main purpose of a motherboard chipset?", "Manage communication between components"]
        ],

        // ==================================
        // SOFTWARE - 40 QUESTIONS
        // ==================================

        software: [
            // EASY - 14
            ["easy", "What is software?", "A set of programs and instructions"],
            ["easy", "Which software manages computer hardware and applications?", "Operating System"],
            ["easy", "Which of these is an operating system?", "Windows"],
            ["easy", "Which application is commonly used to browse websites?", "Web Browser"],
            ["easy", "Which software is commonly used to create documents?", "Microsoft Word"],
            ["easy", "Which software is commonly used for spreadsheets?", "Microsoft Excel"],
            ["easy", "Which software is commonly used to create presentations?", "Microsoft PowerPoint"],
            ["easy", "What is antivirus software designed to do?", "Detect and help remove malware"],
            ["easy", "Which of these is an example of open-source software?", "Linux"],
            ["easy", "What is a computer application?", "Software designed for a task"],
            ["easy", "What is a file extension?", "A suffix identifying a file type"],
            ["easy", "Which file extension is commonly used for PDF documents?", ".pdf"],
            ["easy", "Which file extension is commonly used for plain text files?", ".txt"],
            ["easy", "What is a software update?", "A newer version or improvement"],

            // MEDIUM - 13
            ["medium", "What is the purpose of a device driver?", "Help the OS communicate with hardware"],
            ["medium", "What is firmware?", "Software stored in hardware"],
            ["medium", "What does GUI stand for?", "Graphical User Interface"],
            ["medium", "What does CLI stand for?", "Command Line Interface"],
            ["medium", "Which type of software is designed to manage system resources?", "System Software"],
            ["medium", "What is a compiler used for?", "Translate source code into another form"],
            ["medium", "What is an interpreter used for?", "Execute or translate code step by step"],
            ["medium", "What is a database management system?", "Software for managing databases"],
            ["medium", "Which software is used to compress files?", "File Compression Utility"],
            ["medium", "What is a software patch?", "A small update that fixes or improves software"],
            ["medium", "What is a software license?", "Terms governing software use"],
            ["medium", "What does SaaS stand for?", "Software as a Service"],
            ["medium", "What is a virtual machine?", "A software-based computer environment"],

            // HARD - 13
            ["hard", "What does API stand for?", "Application Programming Interface"],
            ["hard", "What is an SDK?", "Software Development Kit"],
            ["hard", "What does IDE stand for?", "Integrated Development Environment"],
            ["hard", "What is the purpose of a linker?", "Combine compiled program components"],
            ["hard", "What is an executable file?", "A file that can run a program"],
            ["hard", "What does GPL stand for?", "GNU General Public License"],
            ["hard", "What is containerization in software?", "Packaging apps with their dependencies"],
            ["hard", "What does virtualization allow?", "Running virtual computing environments"],
            ["hard", "What is a software dependency?", "A component required by another program"],
            ["hard", "What does CI stand for in software development?", "Continuous Integration"],
            ["hard", "What is regression testing?", "Testing to check existing features still work"],
            ["hard", "What is version control used for?", "Tracking changes to files and code"],
            ["hard", "What does open-source software generally mean?", "Its source code is available under a license"]
        ],

        // ==================================
        // WINDOWS - 40 QUESTIONS
        // ==================================

        windows: [
            // EASY - 14
            ["easy", "Which company develops Microsoft Windows?", "Microsoft"],
            ["easy", "Which shortcut opens File Explorer?", "Win + E"],
            ["easy", "Which shortcut locks a Windows PC?", "Win + L"],
            ["easy", "Which shortcut opens the Start menu?", "Win"],
            ["easy", "Which shortcut opens the Run dialog?", "Win + R"],
            ["easy", "Which shortcut shows the desktop?", "Win + D"],
            ["easy", "Which shortcut opens Windows Settings?", "Win + I"],
            ["easy", "Which application manages files and folders?", "File Explorer"],
            ["easy", "Where are deleted files commonly placed before permanent removal?", "Recycle Bin"],
            ["easy", "Which key is commonly used to rename a selected file?", "F2"],
            ["easy", "Which key refreshes the desktop?", "F5"],
            ["easy", "Which shortcut copies selected files?", "Ctrl + C"],
            ["easy", "Which shortcut pastes copied files?", "Ctrl + V"],
            ["easy", "Which shortcut opens Windows Search?", "Win + S"],

            // MEDIUM - 13
            ["medium", "Which shortcut opens Task Manager directly?", "Ctrl + Shift + Esc"],
            ["medium", "Which shortcut opens the Quick Link menu?", "Win + X"],
            ["medium", "Which shortcut opens clipboard history when enabled?", "Win + V"],
            ["medium", "Which shortcut opens the Windows security screen?", "Ctrl + Alt + Delete"],
            ["medium", "Which tool shows hardware and software system information?", "System Information"],
            ["medium", "Which Windows utility manages disk partitions?", "Disk Management"],
            ["medium", "Which utility checks and repairs certain file system errors?", "CHKDSK"],
            ["medium", "Which Windows feature helps restore previous system states?", "System Restore"],
            ["medium", "Which utility displays running services?", "Services"],
            ["medium", "Which shortcut opens the emoji panel?", "Win + ."],
            ["medium", "Which shortcut opens the Windows widgets board?", "Win + W"],
            ["medium", "Which shortcut opens the Windows task view?", "Win + Tab"],
            ["medium", "Which tool can manage startup applications?", "Task Manager"],

            // HARD - 13
            ["hard", "Which command displays IP configuration in Command Prompt?", "ipconfig"],
            ["hard", "Which command tests network connectivity using ICMP echo requests?", "ping"],
            ["hard", "Which command displays the Windows directory structure?", "tree"],
            ["hard", "Which command lists files and folders in Command Prompt?", "dir"],
            ["hard", "Which command changes the current directory?", "cd"],
            ["hard", "Which command checks and repairs protected Windows system files?", "sfc /scannow"],
            ["hard", "Which command displays the route taken by network packets?", "tracert"],
            ["hard", "Which command displays active network connections and ports?", "netstat"],
            ["hard", "Which command displays the DNS cache?", "ipconfig /displaydns"],
            ["hard", "Which command clears the DNS resolver cache?", "ipconfig /flushdns"],
            ["hard", "Which command opens the Registry Editor?", "regedit"],
            ["hard", "Which command opens the Services management console?", "services.msc"],
            ["hard", "Which command opens the Disk Management console?", "diskmgmt.msc"]
        ],

        // ==================================
        // INTERNET - 40 QUESTIONS
        // ==================================

        internet: [
            // EASY - 14
            ["easy", "What does WWW stand for?", "World Wide Web"],
            ["easy", "What is a web browser used for?", "Accessing websites"],
            ["easy", "What does URL stand for?", "Uniform Resource Locator"],
            ["easy", "Which protocol is commonly used to load secure websites?", "HTTPS"],
            ["easy", "What does HTTP stand for?", "Hypertext Transfer Protocol"],
            ["easy", "What is an email address used for?", "Sending and receiving email"],
            ["easy", "Which symbol is required in a standard email address?", "@"],
            ["easy", "What is a search engine used for?", "Finding information online"],
            ["easy", "Which company operates the Google search engine?", "Google"],
            ["easy", "What is a website?", "A collection of related web pages"],
            ["easy", "What is downloading?", "Receiving data from the internet"],
            ["easy", "What is uploading?", "Sending data to another system"],
            ["easy", "What does Wi-Fi provide?", "Wireless network connectivity"],
            ["easy", "What is a hyperlink?", "A clickable link to another resource"],

            // MEDIUM - 13
            ["medium", "What does DNS stand for?", "Domain Name System"],
            ["medium", "What does IP stand for in networking?", "Internet Protocol"],
            ["medium", "What does ISP stand for?", "Internet Service Provider"],
            ["medium", "What is an IP address used for?", "Identifying a network interface"],
            ["medium", "What is a domain name?", "A human-readable internet address"],
            ["medium", "What does FTP stand for?", "File Transfer Protocol"],
            ["medium", "What is cloud storage?", "Storing data on remote servers"],
            ["medium", "What is a browser cookie?", "A small piece of website data"],
            ["medium", "What is a browser cache?", "Stored copies of web resources"],
            ["medium", "What is two-factor authentication?", "Using two different verification factors"],
            ["medium", "What is phishing?", "A deceptive attempt to steal information"],
            ["medium", "What does VPN stand for?", "Virtual Private Network"],
            ["medium", "What is bandwidth?", "A network's data-carrying capacity"],

            // HARD - 13
            ["hard", "Which port is the default for HTTP?", "80"],
            ["hard", "Which port is the default for HTTPS?", "443"],
            ["hard", "Which port is commonly used by DNS over UDP?", "53"],
            ["hard", "Which port is the default for SSH?", "22"],
            ["hard", "Which port is commonly used by SMTP for server-to-server email transfer?", "25"],
            ["hard", "What does TCP stand for?", "Transmission Control Protocol"],
            ["hard", "What does UDP stand for?", "User Datagram Protocol"],
            ["hard", "What does DHCP stand for?", "Dynamic Host Configuration Protocol"],
            ["hard", "What does MAC stand for in a network MAC address?", "Media Access Control"],
            ["hard", "What does CDN stand for?", "Content Delivery Network"],
            ["hard", "What does TLS stand for?", "Transport Layer Security"],
            ["hard", "What is a reverse proxy?", "A server that forwards client requests to backend servers"],
            ["hard", "What does IPv6 use for address length?", "128 bits"]
        ],

        // ==================================
        // MS OFFICE - 40 QUESTIONS
        // ==================================

        office: [
            // EASY - 14
            ["easy", "Which Microsoft Office application is used for documents?", "Microsoft Word"],
            ["easy", "Which Microsoft Office application is used for spreadsheets?", "Microsoft Excel"],
            ["easy", "Which Microsoft Office application is used for presentations?", "Microsoft PowerPoint"],
            ["easy", "Which Microsoft Office application is used for email and calendars?", "Microsoft Outlook"],
            ["easy", "Which application is used to create databases in Microsoft Office?", "Microsoft Access"],
            ["easy", "Which shortcut makes selected text bold in Word?", "Ctrl + B"],
            ["easy", "Which shortcut makes selected text italic in Word?", "Ctrl + I"],
            ["easy", "Which shortcut underlines selected text?", "Ctrl + U"],
            ["easy", "Which shortcut saves an Office document?", "Ctrl + S"],
            ["easy", "Which shortcut opens the Print dialog?", "Ctrl + P"],
            ["easy", "Which symbol begins a formula in Excel?", "="],
            ["easy", "What is an Excel cell?", "The intersection of a row and column"],
            ["easy", "What is a PowerPoint slide?", "A single page of a presentation"],
            ["easy", "Which shortcut starts a PowerPoint slideshow from the beginning?", "F5"],

            // MEDIUM - 13
            ["medium", "Which Excel function adds numbers?", "SUM"],
            ["medium", "Which Excel function calculates the average?", "AVERAGE"],
            ["medium", "Which Excel function finds the largest value?", "MAX"],
            ["medium", "Which Excel function finds the smallest value?", "MIN"],
            ["medium", "Which Excel function counts numeric cells?", "COUNT"],
            ["medium", "Which Excel function counts non-empty cells?", "COUNTA"],
            ["medium", "Which Excel function checks a condition?", "IF"],
            ["medium", "Which shortcut inserts a hyperlink in many Office apps?", "Ctrl + K"],
            ["medium", "Which shortcut opens Find and Replace in many Office apps?", "Ctrl + H"],
            ["medium", "Which shortcut inserts a new slide in PowerPoint?", "Ctrl + M"],
            ["medium", "Which PowerPoint view displays slide thumbnails and a large slide?", "Normal View"],
            ["medium", "What is a workbook in Excel?", "An Excel file containing worksheets"],
            ["medium", "What is a worksheet in Excel?", "A grid of cells"],

            // HARD - 13
            ["hard", "Which Excel function counts cells that meet a condition?", "COUNTIF"],
            ["hard", "Which Excel function adds cells that meet a condition?", "SUMIF"],
            ["hard", "Which Excel function searches for a value in a table vertically?", "VLOOKUP"],
            ["hard", "Which modern Excel function searches a range and returns a matching result?", "XLOOKUP"],
            ["hard", "Which Excel function removes extra spaces from text?", "TRIM"],
            ["hard", "Which Excel function joins text strings?", "CONCAT"],
            ["hard", "Which Excel function returns the current date?", "TODAY"],
            ["hard", "Which Excel function returns the current date and time?", "NOW"],
            ["hard", "Which Excel feature summarizes and analyzes large datasets?", "PivotTable"],
            ["hard", "Which Excel feature restricts the type of data entered into a cell?", "Data Validation"],
            ["hard", "Which Word feature records edits made by reviewers?", "Track Changes"],
            ["hard", "Which Word feature creates personalized letters from a data source?", "Mail Merge"],
            ["hard", "Which PowerPoint feature controls the overall design of slides?", "Slide Master"]
        ]

    };

    // ==================================
    // BUILD QUESTION LIST
    // ==================================

    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    const questions = [];

    Object.entries(database).forEach(([category, items]) => {

        items.forEach(([difficulty, question, answer], index) => {

            const wrongAnswers = items
                .filter(item => item[2] !== answer)
                .map(item => item[2]);

            const uniqueWrongAnswers = [...new Set(wrongAnswers)];

            const options = shuffle([
                answer,
                ...shuffle(uniqueWrongAnswers).slice(0, 3)
            ]);

            questions.push({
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
    // VALIDATE DATABASE
    // ==================================

    const expected = {
        hardware: 40,
        software: 40,
        windows: 40,
        internet: 40,
        office: 40
    };

    let valid = true;

    Object.entries(expected).forEach(([category, count]) => {

        if (database[category].length !== count) {
            console.error(
                `${category}: Expected ${count}, found ${database[category].length}`
            );

            valid = false;
        }

    });

    if (questions.length !== 200) {
        console.error("Expected 200 questions, found:", questions.length);
        valid = false;
    }

    // ==================================
    // PUBLIC DATABASE API
    // ==================================

    window.GAMEPLAY2_COMPUTER_DATA = {

        totalQuestions: questions.length,

        valid,

        categories: database,

        questions,

        getQuestions: function (
            category = "all",
            difficulty = "all"
        ) {

            return shuffle(
                questions.filter(item => {

                    const categoryMatch =
                        category === "all" ||
                        item.category === category;

                    const difficultyMatch =
                        difficulty === "all" ||
                        item.difficulty === difficulty;

                    return categoryMatch && difficultyMatch;

                })
            );

        }

    };

    console.info(
        "Gameplay2 Computer Practice:",
        questions.length,
        "questions loaded."
    );

})();
