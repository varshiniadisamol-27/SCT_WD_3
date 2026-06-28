const questions = [
    {
        question: "Which language is used to style web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "Java", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "Anchor (<a>)", correct: true },
            { text: "Paragraph (<p>)", correct: false },
            { text: "Image (<img>)", correct: false },
            { text: "Division (<div>)", correct: false }
        ]
    },
    {
        question: "Which language makes websites interactive?",
        answers: [
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: true },
            { text: "SQL", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "JavaScript was originally developed by which company?",
        answers: [
            { text: "Google", correct: false },
            { text: "Microsoft", correct: false },
            { text: "Netscape", correct: true },
            { text: "Apple", correct: false }
        ]
    },
    {
        question: "Which CSS property changes text color?",
        answers: [
            { text: "font-color", correct: false },
            { text: "background-color", correct: false },
            { text: "color", correct: true },
            { text: "text-style", correct: false }
        ]
    }
];

const question = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const progress = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");
const timer = document.getElementById("timer");

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let interval;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    nextBtn.innerHTML = "Next Question →";
    showQuestion();
}

function showQuestion() {

    resetState();

    const current = questions[currentQuestion];

    question.textContent = current.question;

    progress.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    current.answers.forEach(answer => {

        const button = document.createElement("button");

        button.classList.add("btn");

        button.textContent = answer.text;

        if (answer.correct) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);

    });

    startTimer();

}

function resetState() {

    clearInterval(interval);

    nextBtn.style.display = "none";

    answerButtons.innerHTML = "";

}

function startTimer() {

    timeLeft = 15;

    timer.textContent = `⏳ ${timeLeft}s`;

    interval = setInterval(() => {

        timeLeft--;

        timer.textContent = `⏳ ${timeLeft}s`;

        if (timeLeft <= 0) {

            clearInterval(interval);

            Array.from(answerButtons.children).forEach(button => {

                button.disabled = true;

                if (button.dataset.correct === "true") {

                    button.classList.add("correct");

                }

            });

            nextBtn.style.display = "block";

        }

    }, 1000);

}

function selectAnswer(e) {

    clearInterval(interval);

    const selected = e.target;

    const isCorrect = selected.dataset.correct === "true";

    if (isCorrect) {

        selected.classList.add("correct");

        score++;

    } else {

        selected.classList.add("wrong");

    }

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {

            button.classList.add("correct");

        }

        button.disabled = true;

    });

    nextBtn.style.display = "block";

}

function showScore() {

    resetState();

    timer.textContent = "🎉";

    progress.textContent = "Quiz Completed";

    progressBar.style.width = "100%";

    question.innerHTML = `
        You scored <br><br>
        <strong>${score} / ${questions.length}</strong>
    `;

    let message = "";

    if (score === questions.length) {
        message = "🏆 Excellent!";
    } else if (score >= 3) {
        message = "👏 Good Job!";
    } else {
        message = "📚 Keep Practicing!";
    }

    answerButtons.innerHTML = `<h3>${message}</h3>`;

    nextBtn.textContent = "Restart Quiz";

    nextBtn.style.display = "block";

}

nextBtn.addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else if (nextBtn.textContent === "Restart Quiz") {

        startQuiz();

    } else {

        showScore();

    }

});

startQuiz();