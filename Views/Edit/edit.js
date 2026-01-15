// DOM Elements
const qForm = document.getElementById("question-form");
const qList = document.getElementById("question-list");

// Load questions from localStorage or default to your original questions
let questions = JSON.parse(localStorage.getItem("quizQuestions")) || [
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

// Save questions to localStorage
function saveQuestions() {
  localStorage.setItem("quizQuestions", JSON.stringify(questions));
}

// Render the questions list
function renderQuestions() {
  qList.innerHTML = "";
  questions.forEach((q, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${q.title}</strong> 
      [A: ${q.choiceA}, B: ${q.choiceB}, C: ${q.choiceC}, D: ${q.choiceD}] 
      Correct: ${q.correct} 
      <button data-index="${index}" class="delete-btn">Delete</button>
    `;
    qList.appendChild(li);
  });

  // Add delete functionality
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.index;
      questions.splice(idx, 1);
      saveQuestions();
      renderQuestions();
    });
  });
}

// Handle form submission to add a new question
qForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newQuestion = {
    title: document.getElementById("q-title").value,
    choiceA: document.getElementById("q-A").value,
    choiceB: document.getElementById("q-B").value,
    choiceC: document.getElementById("q-C").value,
    choiceD: document.getElementById("q-D").value,
    correct: document.getElementById("q-correct").value
  };

  questions.push(newQuestion);
  saveQuestions();
  renderQuestions();
  qForm.reset();
});

// Initial render
renderQuestions();
