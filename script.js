function openContact() {
    document.getElementById("contactModal").style.display = "block";
}

function closeContact() {
    document.getElementById("contactModal").style.display = "none";
}

function openLogin() {
    alert("Login feature coming soon!");
}

/* For G.K */
function showContent(id) {
    let sections = document.querySelectorAll('.gk-section');
    sections.forEach(sec => sec.style.display = "none");
    document.getElementById(id).style.display = "block";
}

/* Typing Practice */
const output = document.getElementById("output");
const toggleBtn = document.getElementById("toggleLang");
const stats = document.getElementById("stats"); // add in HTML

let isHindi = true;
let isCaps = false;
let isShift = false;

let startTime = null;

/* Key Map */
const keyMap = {
    "1": "१", "2": "२", "3": "३", "4": "४", "5": "५",
    "6": "६", "7": "७", "8": "८", "9": "९", "0": "०",

    "q": "ौ", "w": "ै", "e": "ा", "r": "ी", "t": "ू",
    "y": "ब", "u": "ह", "i": "ग", "o": "द", "p": "ज", 
    "h": "प", "j": "र", "k": "क", "l": "त", ";": "च", "'": "ट",

    "z": "ॆ", "x": "ं", "c": "म", "v": "न", "b": "व",
    "n": "ल", "m": "स"
};

const shiftToKeyMap = {
    "!": "1", "@": "2", "#": "3", "$": "4", "%": "5",
    "^": "6", "&": "7", "*": "8", "(": "9", ")": "0"
};

const shiftSymbolMap = {
    "{": "[",
    "}": "]",
    ":": ";",
    "\"": "'",
    "<": ",",
    ">": ".",
    "?": "/",
    "|": "\\",
    "+": "=", 
    "_": "-"    
};

/* Fast Button Map */
const buttonMap = {};
document.querySelectorAll(".keyboard button").forEach(btn => {
    if (btn.dataset.eng) {
        buttonMap[btn.dataset.eng] = btn;
    }
});

/* UI Update */
function updateKeyboardUI() {
    const buttons = document.querySelectorAll(".keyboard button");

    buttons.forEach(btn => {
        const hin = btn.querySelector(".hin");
        const eng = btn.querySelector(".eng");

        if (!hin || !eng) return;

        if (isHindi) {
            hin.style.display = "block";
            eng.style.display = "block";

            if (isShift && btn.dataset.shift) {
                hin.innerText = btn.dataset.shift;
            } else {
                hin.innerText = btn.dataset.key;
            }
        } else {
            hin.style.display = "none";
            eng.style.display = "block";
        }
    });
}

/* Language Toggle */
toggleBtn.addEventListener("click", () => {
    isHindi = !isHindi;
    toggleBtn.innerText = isHindi ? "Switch to English" : "Switch to Hindi";
    updateKeyboardUI();
});

/* Typing Stats */
function updateStats() {
    let text = output.value.trim();

    let words = text.length > 0 ? text.split(/\s+/).length : 0;

    let time = (Date.now() - startTime) / 60000; // minutes
    let wpm = time > 0 ? Math.round(words / time) : 0;

    stats.innerText = `Words: ${words} | Speed: ${wpm} WPM`;
}

/* Main Keyboard Logic */
document.addEventListener("keydown", (e) => {

    isCaps = e.getModifierState("CapsLock");
    if (e.key === "Shift") isShift = true;

    updateKeyboardUI();

    let key = e.key;

    // allow shortcuts
    if (!e.ctrlKey && !e.altKey) {
        if (key.length === 1 || key === "Backspace" || key === " ") {
            e.preventDefault();
        }
    }

    if (!startTime) startTime = Date.now();

    /* SPACE */
    if (key === " ") {
        output.value += " ";
        updateStats();
        return;
    }

    /* BACKSPACE */
    if (key === "Backspace") {
    let start = output.selectionStart;
    let end = output.selectionEnd;

    if (start === end && start > 0) {
        // delete one char before cursor
        output.value =
            output.value.slice(0, start - 1) +
            output.value.slice(end);

        output.setSelectionRange(start - 1, start - 1);
    } else {
        // delete selected text
        output.value =
            output.value.slice(0, start) +
            output.value.slice(end);

        output.setSelectionRange(start, start);
    }

    updateStats();
    return;
}

    /* ENGLISH MODE */
    if (!isHindi) {
        if (key.length === 1) {
            const isUpper = (isCaps && !isShift) || (!isCaps && isShift);
            output.value += isUpper ? key.toUpperCase() : key.toLowerCase();
            updateStats();
        }
        return;
    }

    /* HINDI MODE */

    // 🔥 Convert Shift symbol → base key (numbers + symbols)
if (shiftToKeyMap[key]) {
    key = shiftToKeyMap[key];
} else if (shiftSymbolMap[key]) {
    key = shiftSymbolMap[key];
}

    key = key.toLowerCase();

    let btn = buttonMap[key];

    if (btn || keyMap[key]) {

        let char;

        if (e.shiftKey && btn?.dataset.shift) {
            char = btn.dataset.shift;
        } else {
            char = keyMap[key] || btn?.dataset.key;
        }

        let lastChar = output.value.slice(-1);

        if (e.shiftKey && key === "=") {
    output.value += "ऋ";
    updateStats();
    return;
}

        // Improved Matra Handling
        const matras = "ािीुूेैोौ";
const isConsonant = (ch) => {
    return /[क-ह]/.test(ch);
};

if (matras.includes(char) && lastChar && isConsonant(lastChar)) {
    output.value += char; // just add matra
} else {
    output.value += char;
}

        updateStats();
    }
});

/* Keyup */
document.addEventListener("keyup", (e) => {
    if (e.key === "Shift") isShift = false;
    updateKeyboardUI();
});

/* Mouse Click */
document.querySelectorAll(".keyboard button").forEach(btn => {
    btn.addEventListener("click", () => {

        if (!startTime) startTime = Date.now();

        if (btn.id === "space") {
            output.value += " ";
        }
        else if (btn.id === "backspace") {
    let start = output.selectionStart;
    let end = output.selectionEnd;

    if (start === end && start > 0) {
        output.value =
            output.value.slice(0, start - 1) +
            output.value.slice(end);

        output.setSelectionRange(start - 1, start - 1);
    } else {
        output.value =
            output.value.slice(0, start) +
            output.value.slice(end);

        output.setSelectionRange(start, start);
    }
}
        else {

            if (!isHindi) {
                let engKey = btn.dataset.eng;
                const isUpper = (isCaps && !isShift) || (!isCaps && isShift);
                output.value += isUpper
                    ? engKey.toUpperCase()
                    : engKey.toLowerCase();
            } else {
                let char = isShift
                    ? (btn.dataset.shift || btn.dataset.key)
                    : btn.dataset.key;

                let lastChar = output.value.slice(-1);

                if ("ािीुूेैोौ".includes(char) && lastChar) {
                    output.value = output.value.slice(0, -1) + lastChar + char;
                } else {
                    output.value += char;
                }
            }
        }

        updateStats();
    });
});

/* Init */
updateKeyboardUI();