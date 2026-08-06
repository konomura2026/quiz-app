const questions = [
  {
    question: "日本の首都はどこでしょう？",
    choices: ["大阪", "京都", "東京", "名古屋"],
    answerIndex: 2,
  },
  {
    question: "1年（平年）は何日でしょう？",
    choices: ["360日", "365日", "366日", "370日"],
    answerIndex: 1,
  },
  {
    question: "世界で最も面積が大きい大陸はどれでしょう？",
    choices: ["アフリカ大陸", "ユーラシア大陸", "北アメリカ大陸", "南アメリカ大陸"],
    answerIndex: 1,
  },
  {
    question: "健康な成人の平熱として最も近いものはどれでしょう？",
    choices: ["約33℃", "約36℃", "約39℃", "約42℃"],
    answerIndex: 1,
  },
  {
    question: "水の化学式として正しいものはどれでしょう？",
    choices: ["CO2", "O2", "H2O", "NaCl"],
    answerIndex: 2,
  },
  {
    question: "日本で最も高い山はどれでしょう？",
    choices: ["富士山", "北岳", "立山", "御嶽山"],
    answerIndex: 0,
  },
  {
    question: "1週間は何日でしょう？",
    choices: ["5日", "6日", "7日", "8日"],
    answerIndex: 2,
  },
  {
    question: "虹は一般的に何色とされているでしょう？",
    choices: ["5色", "6色", "7色", "8色"],
    answerIndex: 2,
  },
  {
    question: "太陽系の惑星の中で最も大きいものはどれでしょう？",
    choices: ["地球", "土星", "木星", "火星"],
    answerIndex: 2,
  },
  {
    question: "人間の心臓は体のどのあたりにあるでしょう？",
    choices: ["右胸寄り", "左胸寄り中央", "腹部の中央", "背中側"],
    answerIndex: 1,
  },
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionNumberEl = document.getElementById("question-number");
const questionTotalEl = document.getElementById("question-total");
const questionTextEl = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const scoreTextEl = document.getElementById("score-text");
const retryBtn = document.getElementById("retry-btn");

function loadQuestion() {
  answered = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.disabled = true;
  choicesEl.innerHTML = "";

  const current = questions[currentIndex];
  questionNumberEl.textContent = currentIndex + 1;
  questionTextEl.textContent = current.question;

  current.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.addEventListener("click", () => selectChoice(index, btn));
    choicesEl.appendChild(btn);
  });
}

function selectChoice(selectedIndex, selectedBtn) {
  if (answered) return;
  answered = true;

  const current = questions[currentIndex];
  const isCorrect = selectedIndex === current.answerIndex;

  Array.from(choicesEl.children).forEach((btn, index) => {
    btn.disabled = true;
    if (index === current.answerIndex) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    feedbackEl.textContent = "正解です！";
    feedbackEl.classList.add("correct");
  } else {
    feedbackEl.textContent = "不正解です…";
    feedbackEl.classList.add("incorrect");
  }

  nextBtn.disabled = false;
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  scoreTextEl.textContent = `${questions.length}問中 ${score}問正解！`;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

retryBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

questionTotalEl.textContent = questions.length;
loadQuestion();
