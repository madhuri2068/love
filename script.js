const startDate = new Date("2023-09-20T22:49:00");
let yesScale = 1;
let timerStarted = false;

// PASSWORD
function checkPassword() {
    if (passwordInput.value === "uvauva") {
        passwordScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");

        const music = document.getElementById("bgMusic");
        music.volume = 0.4;
        music.play();

        if (!timerStarted) {
            startTimer();
            timerStarted = true;
        }
    } else {
        error.innerText = "Wrong password 😤";
    }
}

// TIMER
function startTimer() {
    setInterval(() => {
        const now = new Date();
        const diff = now - startDate;

        days.innerText = Math.floor(diff / (1000*60*60*24));
        hours.innerText = Math.floor(diff / (1000*60*60)) % 24;
        minutes.innerText = Math.floor(diff / (1000*60)) % 60;
        seconds.innerText = Math.floor(diff / 1000) % 60;
    }, 1000);
}

// SURPRISE VIDEO
function showSurprise() {
    const overlay = document.getElementById("videoOverlay");
    const video = document.getElementById("loveVideo");

    overlay.classList.remove("hidden");
    video.currentTime = 0;
    video.play();

    video.onended = () => {
        overlay.classList.add("hidden");
    };
}

// YES / NO
function yesClicked() {
    // RESET YES SIZE
    yesScale = 1;
    yesBtn.style.transform = "scale(1)";

    gameScreen.classList.add("hidden");
    yesScreen.classList.remove("hidden");
}


function noClicked() {
    yesScale += 0.35;
    yesBtn.style.transform = `scale(${yesScale})`;

    if (yesScale >= 7) {
        gameScreen.classList.add("hidden");
        finalMsg.classList.remove("hidden");
    }
}

// BACK
function goBack() {
    // RESET YES SIZE AGAIN (important)
    yesScale = 1;
    yesBtn.style.transform = "scale(1)";

    yesScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
}
