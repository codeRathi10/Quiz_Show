// ===============================
// Select HTML Elements
// ===============================

const questionElement = document.getElementById("question");

const answerButtons = document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");

const skipButton = document.getElementById("skip-btn");

const timerElement = document.getElementById("time");

const currentQuestionElement = document.getElementById("current-question");

const quizContainer = document.querySelector(".quiz-container");

const resultContainer = document.querySelector(".result-container");

const scoreText = document.getElementById("score-text");

const playAgainButton = document.getElementById("play-again-btn");

const loadingScreen = document.getElementById("loading-screen");


// ===============================
// Quiz Variables
// ===============================

let questions = [];

let currentQuestionIndex = 0;

let score = 0;

let selectedAnswer = "";

let timer;

let timeLeft = 30;


// ===============================
// Fetch Questions From API
// ===============================

async function fetchQuestions() {

    try {

        // Show Loading Screen
        loadingScreen.classList.remove("hide");

        // Hide Quiz Until Questions Load
        quizContainer.classList.add("hide");

        // API Request
        const response = await fetch(
            "https://opentdb.com/api.php?amount=10&type=multiple"
        );

        // Convert Response To JSON
        const data = await response.json();

        // Store Questions
        questions = data.results;

        // Hide Loading Screen
        loadingScreen.classList.add("hide");

        // Show Quiz
        quizContainer.classList.remove("hide");

        // Load First Question
        showQuestion();

    } catch (error) {

        // Error Handling
        loadingScreen.innerText =
            "Failed To Load Questions!";
        
        console.log(error);
    }
}


// ===============================
// Show Current Question
// ===============================

function showQuestion() {

    // Clear Previous Timer
    clearInterval(timer);

    // Reset Timer
    timeLeft = 30;

    // Start Timer Again
    startTimer();

    // Clear Old Answers
    answerButtons.innerHTML = "";

    // Get Current Question
    const currentQuestion =
        questions[currentQuestionIndex];

    // Update Question Counter
    currentQuestionElement.innerText =
        currentQuestionIndex + 1;

    // Show Question Text
    questionElement.innerHTML =
        currentQuestion.question;

    // Combine Correct + Incorrect Answers
    const answers = [
        ...currentQuestion.incorrect_answers,
        currentQuestion.correct_answer
    ];

    // Shuffle Answers
    answers.sort(() => Math.random() - 0.5);

    // Create Buttons Dynamically
    answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerText = answer;

        button.classList.add("answer-btn");

        // Add Click Event
        button.addEventListener("click", () => {

            // Remove Selected Class From All Buttons
            const allButtons =
                document.querySelectorAll(".answer-btn");

            allButtons.forEach(btn => {
                btn.classList.remove("selected");
            });

            // Add Selected Class
            button.classList.add("selected");

            // Store Selected Answer
            selectedAnswer = answer;
        });

        // Add Button To HTML
        answerButtons.appendChild(button);
    });
}


// ===============================
// Timer Function
// ===============================

function startTimer() {

    // Show Initial Time
    timerElement.innerText = timeLeft;

    // Start Countdown
    timer = setInterval(() => {

        timeLeft--;

        timerElement.innerText = timeLeft;

        // If Time Ends
        if (timeLeft <= 0) {

            // Stop Timer
            clearInterval(timer);

            // Auto Skip Question
            nextQuestion();
        }

    }, 1000);
}


// ===============================
// Check Answer
// ===============================

function checkAnswer() {

    // Correct Answer
    const correctAnswer =
        questions[currentQuestionIndex]
        .correct_answer;

    // Compare Answers
    if (selectedAnswer === correctAnswer) {

        score++;
    }
}


// ===============================
// Move To Next Question
// ===============================

function nextQuestion() {

    // Stop Timer
    clearInterval(timer);

    // Check Answer Before Moving
    checkAnswer();

    // Reset Selected Answer
    selectedAnswer = "";

    // Move To Next Question
    currentQuestionIndex++;

    // If Quiz Finished
    if (currentQuestionIndex >= questions.length) {

        showResult();

    } else {

        showQuestion();
    }
}


// ===============================
// Show Final Result
// ===============================

function showResult() {

    // Hide Quiz
    quizContainer.classList.add("hide");

    // Show Result Container
    resultContainer.classList.remove("hide");

    // Show Final Score
    scoreText.innerText =
        `Your Score : ${score} / ${questions.length}`;
}


// ===============================
// Restart Quiz
// ===============================

function restartQuiz() {

    // Reset Variables
    currentQuestionIndex = 0;

    score = 0;

    selectedAnswer = "";

    // Hide Result Screen
    resultContainer.classList.add("hide");

    // Fetch New Questions
    fetchQuestions();
}


// ===============================
// Button Event Listeners
// ===============================

// Next Button
nextButton.addEventListener("click", () => {

    nextQuestion();
});


// Skip Button
skipButton.addEventListener("click", () => {

    // Reset Selected Answer
    selectedAnswer = "";

    nextQuestion();
});


// Play Again Button
playAgainButton.addEventListener("click", () => {

    restartQuiz();
});


// ===============================
// Start Quiz On Page Load
// ===============================

fetchQuestions();