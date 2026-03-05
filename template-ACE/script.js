
// --- Screen Navigation ---
function navigateTo(screenId) {
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });

    const target = document.getElementById(`screen-${screenId}`);
    target.style.display = 'block';
    // Small timeout to allow display:block to register before adding opacity class
    setTimeout(() => target.classList.add('active'), 10);

    // Reset states when navigating away
    if(screenId === 'menu') {
        resetStopwatch();
        resetCountdown();
    }
}

// --- Helper: Format Time ---
function formatTime(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const mins = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
}

// --- Stopwatch Logic ---
let swInterval;
let swSeconds = 0;
let isSwRunning = false;

function toggleStopwatch() {
    const btn = document.getElementById('sw-start-btn');
    if (!isSwRunning) {
        isSwRunning = true;
        btn.innerText = 'Pause';
        swInterval = setInterval(() => {
            swSeconds++;
            document.getElementById('sw-display').innerText = formatTime(swSeconds);
        }, 1000);
    } else {
        isSwRunning = false;
        btn.innerText = 'Continue';
        clearInterval(swInterval);
    }
}

function resetStopwatch() {
    clearInterval(swInterval);
    isSwRunning = false;
    swSeconds = 0;
    document.getElementById('sw-display').innerText = '00:00:00';
    document.getElementById('sw-start-btn').innerText = 'Start';
}

// --- Countdown Logic ---
let cdInterval;
let cdSeconds = 0;
let isCdRunning = false;
let cdInputSequence = ""; // Tracks numeric input

function updateCdDisplay() {
    // Take the sequence, pad it to 6 digits, and split into HH:MM:SS
    let padded = cdInputSequence.padStart(6, '0');
    let h = padded.substring(0, 2);
    let m = padded.substring(2, 4);
    let s = padded.substring(4, 6);
    document.getElementById('cd-display').innerText = `${h}:${m}:${s}`;

    // Convert current display to total seconds for the countdown
    cdSeconds = (parseInt(h) * 3600) + (parseInt(m) * 60) + parseInt(s);
}

function inputCd(num) {
    if (cdInputSequence.length < 6) {
        cdInputSequence += num;
        updateCdDisplay();
    }
}

function toggleCountdown() {
    const btn = document.getElementById('cd-start-btn');
    const numButtons = document.querySelectorAll('#cd-numpad button');

    if (!isCdRunning) {
        if (cdSeconds <= 0) return; // Don't start if 0

        isCdRunning = true;
        btn.innerText = 'Pause';
        numButtons.forEach(b => b.disabled = true);

        cdInterval = setInterval(() => {
            cdSeconds--;
            if (cdSeconds <= 0) {
                clearInterval(cdInterval);
                resetCountdown();
                alert("Time is up!");
            } else {
                document.getElementById('cd-display').innerText = formatTime(cdSeconds);
            }
        }, 1000);
    } else {
        isCdRunning = false;
        btn.innerText = 'Continue';
        clearInterval(cdInterval);
    }
}

function resetCountdown() {
    clearInterval(cdInterval);
    isCdRunning = false;
    cdSeconds = 0;
    cdInputSequence = "";
    document.getElementById('cd-display').innerText = '00:00:00';
    document.getElementById('cd-start-btn').innerText = 'Start';
    document.querySelectorAll('#cd-numpad button').forEach(b => b.disabled = false);
}