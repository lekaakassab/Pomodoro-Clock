let length = 25;
let time = length * 60;
let timer = null;
let running = false;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  if (seconds < 10) seconds = "0" + seconds;

  document.getElementById("timer").textContent =
    minutes + ":" + seconds;
}

document.getElementById("start").onclick = function () {

  if (running) return;

  running = true;

  timer = setInterval(function () {

    time--;

    updateDisplay();

    if (time <= 0) {
      clearInterval(timer);
      running = false;
      alert("Pomodoro finished!");
    }

  }, 1000);
};

document.getElementById("reset").onclick = function () {

  clearInterval(timer);
  running = false;

  time = length * 60;
  updateDisplay();
};

document.getElementById("plus").onclick = function () {

  if (running) return;

  length++;
  document.getElementById("length").textContent = length;

  time = length * 60;
  updateDisplay();
};

document.getElementById("minus").onclick = function () {

  if (running) return;
  if (length > 1) {
    length--;
    document.getElementById("length").textContent = length;

    time = length * 60;
    updateDisplay();
  }
};

updateDisplay();
