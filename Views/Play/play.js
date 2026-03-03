// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#score");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

dom_choiceA.addEventListener("click", () => onPlayerSubmit("A"));
dom_choiceB.addEventListener("click", () => onPlayerSubmit("B"));
dom_choiceC.addEventListener("click", () => onPlayerSubmit("C"));
dom_choiceD.addEventListener("click", () => onPlayerSubmit("D"));


// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view,
  runningQuestionIndex = 0;
  score = 0;
  
  renderQuestion();
  hide(dom_start);
  show(dom_quiz);
  hide(dom_score);

}

function renderQuestion() {
  // Render the current question on the quiz view
  const currentQuestion = questions[runningQuestionIndex];
  dom_question.textContent = currentQuestion.title;
  dom_choiceA.textContent = currentQuestion.choiceA;
  dom_choiceB.textContent = currentQuestion.choiceB;
  dom_choiceC.textContent = currentQuestion.choiceC;
  dom_choiceD.textContent = currentQuestion.choiceD;
}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  const currentQuestion = questions[runningQuestionIndex];
  if (answer === currentQuestion.correct) {
    score++;
  }
  runningQuestionIndex++;
  if (runningQuestionIndex < questions.length) {
    renderQuestion();
    show(dom_quiz);
    hide(dom_score);
  } else {
    renderScore();
    hide(dom_quiz);
    show(dom_score);
  }

}

function renderScore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent
  const scorePerCent = Math.round((100 * score) / questions.length);
  let emoji = "";

  if(scorePerCent <20){
    emoji = "😞";
    message= "You need to study more!";
  }else if(scorePerCent >=20 && scorePerCent <40){
    emoji = "😕";
    message= "Better luck next time!";
  }else if(scorePerCent >=40 && scorePerCent <60){
    emoji = "😐";
    message= "Not bad!";
  }else if(scorePerCent >=60 && scorePerCent <80){
    emoji = "🙂";
    message= "Good job!";
  }else{
    emoji = "😃";
    message= "Excellent work!";
  }

  dom_score.innerHTML = `<h2>Your score: ${scorePerCent}% ${emoji} </h2>`;
  dom_score.innerHTML += `<p>${message}</p>`;

}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
