
const questions = [
  { question: "What's your name?", choices: ["Angelo", "Not Angelo"], correct: "Angelo" },
  { question: "Do you like JavaScript?", choices: ["Yes", "No"], correct: "Yes" },
  { question: "What letter comes after H?", choices: ["I", "J", "K"], correct: "I" }
];

let currentQuestion = 0;
let repeat = false;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const finalMessage = document.getElementById("final-message");
const credits = document.getElementById("credits");
const repeatButton = document.getElementById("repeat-button");

function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  document.getElementById("question-container").style.opacity = 1;

  choicesEl.innerHTML = "";
  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.onclick = () => handleAnswer(choice);
    choicesEl.appendChild(btn);
  });
}

function handleAnswer(choice) {
  const q = questions[currentQuestion];
  if (choice === q.correct) {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      if (q.correct === "I") {
        showFollowUp();
      }
    }
  } else {
    questionEl.textContent = "Wrong! Try again.";
  }
}

function showFollowUp() {
  questionEl.textContent = "Are you 'I'?";
  choicesEl.innerHTML = "";
  const btn = document.createElement("button");
  btn.textContent = "Yes, I!!";
  btn.onclick = () => showFinalMessage();
  choicesEl.appendChild(btn);
}

function showFinalMessage() {
  document.getElementById("question-container").style.opacity = 0;
  setTimeout(() => {
    finalMessage.style.opacity = 1;
    finalMessage.textContent = repeat ? "I LOVE YOU :>" : "I MISS YOU :>";
    setTimeout(() => {
      credits.style.opacity = 1;
      credits.textContent = "Credits to Angelo for making this script";
      repeatButton.style.display = "inline-block";
    }, 5000);
  }, 1000);
}

repeatButton.onclick = () => {
  currentQuestion = 0;
  repeat = true;
  finalMessage.style.opacity = 0;
  credits.style.opacity = 0;
  repeatButton.style.display = "none";
  setTimeout(showQuestion, 1000);
};

window.onload = showQuestion;
