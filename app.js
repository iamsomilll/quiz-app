let questions = [], currentIndex = 0, score = 0, timer, totalSeconds = 0;

const questionEl = document.querySelector("#question");
const optionBtns = document.querySelectorAll("#options button");
const scoreEl = document.querySelector("#score-display");
const resultScore = document.querySelector("#final-score");
const totalEl = document.querySelector("#total");
const timerEl = document.querySelector("#timer");
const startScreen = document.querySelector("#start-screen");
const quizBox = document.querySelector("#quiz-container");
const resultBox = document.querySelector("#result");

const startBtn = document.querySelector("#start-btn");
const restartBtn = document.querySelector("#restart");
const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");


const startTimer = () => {
  totalSeconds = 0;
  timer = setInterval(() => {
    totalSeconds++;
    const min = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const sec = String(totalSeconds % 60).padStart(2, '0');
    timerEl.textContent = `Time: ${min}:${sec}`;
  }, 1000);
};

const stopTimer = () => clearInterval(timer);

const shuffle = arr => arr.sort(() => Math.random() - 0.5);

const renderQuestion = () => {
  const q = questions[currentIndex];
  const allOptions = shuffle([q.correct_answer, ...q.incorrect_answers]);

  questionEl.innerHTML = q.question;
  optionBtns.forEach((btn, i) => {
    btn.disabled = false;
    btn.className = "w-full py-3 px-4 rounded-lg bg-gray-700 text-gray-200 hover:bg-indigo-600 transition font-medium text-left";
    btn.textContent = allOptions[i];
    btn.onclick = () => handleAnswer(allOptions[i], q.correct_answer, btn);
  });
};

const handleAnswer = (selected, correct, btnClicked) => {
  optionBtns.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) btn.classList.add("bg-green-600");
    else if (btn === btnClicked && selected !== correct) btn.classList.add("bg-red-600");
  });

  if (selected === correct) {
    score++;
    scoreEl.textContent = `Score: ${score}`;
  }

  setTimeout(() => {
    if (++currentIndex < questions.length) renderQuestion();
    else showResult();
  }, 1000);
};

const showResult = () => {
  stopTimer();
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  resultScore.textContent = score;
  totalEl.textContent = questions.length;
};

const resetQuiz = () => {
  score = 0;
  currentIndex = 0;
  scoreEl.textContent = `Score: 0`;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
};

const fetchQuestions = () => {
  fetch("https://opentdb.com/api.php?amount=10&category=21&difficulty=easy&type=multiple")
    .then(res => res.json())
    .then(data => {
      questions = data.results;
      renderQuestion();
    })
    .catch(err => console.error("API Error", err));
};

// Event Listeners
startBtn.onclick = () => {
  startScreen.classList.add("hidden");
  quizBox.classList.remove("hidden");
  fetchQuestions();
  startTimer();
};

restartBtn.onclick = () => {
  resetQuiz();
  fetchQuestions();
  startTimer();
};

nextBtn.onclick = () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    renderQuestion();
  }
};

prevBtn.onclick = () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
};