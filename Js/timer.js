let timerInterval;
let timeLeft = 15;

function startTimer(onTimeout) {
  clearInterval(timerInterval);
  timeLeft = 15;

  timerInterval = setInterval(() => {
    document.getElementById("timer").innerText = `Time: ${timeLeft}`;

    if (--timeLeft < 0) {
      clearInterval(timerInterval);
      onTimeout();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}
