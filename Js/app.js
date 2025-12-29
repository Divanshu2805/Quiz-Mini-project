

const score = createScore();
let current;
let count = 0;
const TOTAL = 5;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

document.getElementById("nextBtn").onclick = next;
startTimer(next);

function load() {
  if (count === TOTAL) return showResult();

  current = generateQuestion();
  questionEl.innerText = current.question;
  optionsEl.innerHTML = "";

  generateOptions(current.answer).forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.onclick = () => check(option);
    optionsEl.appendChild(btn);
  });
}

function check(selected) {
  if (selected === current.answer) {
    score.increase();
  }
  next();
}

function next() {
  count++;
  load();
}

function showResult() {
  const attempts = TOTAL;
  const correct = score.get();

  const accuracy = (correct / attempts) * 100;

  resultEl.innerText =
    `Score: ${correct}/${TOTAL} | Accuracy: ${accuracy}%`;
}

load();
