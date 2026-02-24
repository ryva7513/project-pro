let timeLeft = 60;
let score = 0;
let interval = null;

function startTimer() {
    clearInterval(interval);
    timeLeft = 60;
    score = 0;
    updateDisplay();

    interval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(interval);
            alert("⏱ Temps écoulé !");
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(interval);
}

function addPoint() {
    score++;
    updateDisplay();
}

function resetGame() {
    clearInterval(interval);
    timeLeft = 60;
    score = 0;
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("timer").innerText = timeLeft;
    document.getElementById("score").innerText = "Score : " + score;
}