let score = 0;
let time = 30;
const circle = document.getElementById("circle");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const gameArea = document.getElementById("gameArea");

function randomPosition() {
  const x = Math.random() * (gameArea.clientWidth - 60);
  const y = Math.random() * (gameArea.clientHeight - 60);
  circle.style.left = x + "px";
  circle.style.top = y + "px";
}

circle.onclick = () => {
  score++;
  scoreText.textContent = score;
  randomPosition();
};

setInterval(() => {
  randomPosition();
  circle.style.display = "block";
}, 1000);

const timer = setInterval(() => {
  time--;
  timeText.textContent = time;
  if (time === 0) {
    clearInterval(timer);
    circle.style.display = "none";
    alert("انتهت اللعبة! نتيجتك: " + score);
  }
}, 1000);
