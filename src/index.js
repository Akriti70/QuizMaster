// ===== DOM Elements =====
const quizContainer = document.getElementById("quiz-container");

// Timer element
const timerElement = document.createElement("h3");
timerElement.style.color = "red";
quizContainer.appendChild(timerElement);

let timerInterval;

// ----- Functions -----

function startTimer(quiz) {
    timerElement.textContent = `Time Remaining: ${quiz.timeRemaining}s`;
    timerInterval = setInterval(() => {
        quiz.timeRemaining--;
        timerElement.textContent = `Time Remaining: ${quiz.timeRemaining}s`;
        if (quiz.timeRemaining <= 0) {
            clearInterval(timerInterval);
            showResults(quiz);
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function showQuestion(quiz) {
    quizContainer.innerHTML = "";
    quizContainer.appendChild(timerElement);

    if (quiz.hasEnded()) {
        showResults(quiz);
        return;
    }

    if (quiz.currentQuestionIndex === 0 && !timerInterval) {
        startTimer(quiz);
    }

    const question = quiz.getQuestion();

    const questionElement = document.createElement("h2");
    questionElement.textContent = question.text;
    quizContainer.appendChild(questionElement);

    question.choices.forEach(choice => {
        const button = document.createElement("button");
        button.textContent = choice;
        button.style.display = "block";
        button.style.margin = "5px 0";

        button.addEventListener("click", () => {
            quiz.checkAnswer(choice);
            quiz.moveToNextQuestion();
            showQuestion(quiz);
        });

        quizContainer.appendChild(button);
    });
}

function showResults(quiz) {
    stopTimer();
    quizContainer.innerHTML = "";

    const resultElement = document.createElement("h2");
    resultElement.textContent = `Quiz Over! Your score: ${quiz.correctAnswers} / ${quiz.questions.length}`;
    quizContainer.appendChild(resultElement);

    const restartButton = document.createElement("button");
    restartButton.textContent = "Restart Quiz";
    restartButton.style.marginTop = "20px";
    restartButton.addEventListener("click", () => {
        quiz.currentQuestionIndex = 0;
        quiz.correctAnswers = 0;
        quiz.timeRemaining = quiz.timeLimit;
        quiz.shuffleQuestions();
        showQuestion(quiz);
        startTimer(quiz);
    });
    quizContainer.appendChild(restartButton);
}

// ----- Sample Questions -----
const question1 = new Question(
    "What is the capital of France?",
    ["Paris", "London", "Berlin", "Rome"],
    "Paris",
    1
);
const question2 = new Question(
    "Which number is prime?",
    ["4", "6", "9", "7"],
    "7",
    2
);
const question3 = new Question(
    "Which language runs in a web browser?",
    ["Python", "C++", "JavaScript", "Java"],
    "JavaScript",
    1
);

const quiz = new Quiz([question1, question2, question3], 60, 60);
quiz.shuffleQuestions();
showQuestion(quiz);
