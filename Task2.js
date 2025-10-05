let timer;
let isRunning = false;
let elapsedTime = 0; // in ms
let startTime;
const display = document.getElementById("display");
const laps = document.getElementById("laps");


function updateTime() {
  const currentTime = Date.now() - startTime + elapsedTime;

  const hours = String(Math.floor(currentTime / 3600000)).padStart(2, '0');
  const minutes = String(Math.floor((currentTime % 3600000) / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((currentTime % 60000) / 1000)).padStart(2, '0');
  const milliseconds = String(currentTime % 1000).padStart(3, '0');

  display.textContent = `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    startTime = Date.now();
    timer = setInterval(updateTime, 10);
  }
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  if (isRunning) {
    clearInterval(timer);
    elapsedTime += Date.now() - startTime;
    isRunning = false;
  }
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  elapsedTime = 0;
  display.textContent = "00:00:00.000";
  laps.innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {
  if (isRunning) {
    const li = document.createElement("li");
    li.textContent = display.textContent;
    laps.appendChild(li);
  }
});
