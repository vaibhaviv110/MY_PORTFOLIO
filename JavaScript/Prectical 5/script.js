let startSection = document.getElementById("startSection");
let quizSection = document.getElementById("quizSection");
let resultSection = document.getElementById("resultSection");

let categorySelect = document.getElementById("category");

let startBtn = document.getElementById("startBtn");
let nextBtn = document.getElementById("nextBtn");
let restartBtn = document.getElementById("restartBtn");

let questionElement = document.getElementById("question");
let optionsContainer = document.getElementById("optionsContainer");
let questionNumber = document.getElementById("questionNumber");
let timerElement = document.getElementById("timer");


let score = 0;
let currentQuestion = 0;
let selectedQuestions = [];
let timer;
let timeLeft = 15;

let quizData = {

    javascript: [
        {
            question: "Which keyword declares a variable in JavaScript?",
            options: ["var", "int", "string", "float"],
            answer: 0
        },

        {
            question: "Which symbol is used for comments in JavaScript?",
            options: ["//", "##", "<!--", "**"],
            answer: 0
        },

        {
            question: "Which method prints output in console?",
            options: ["console.log()", "print()", "display()", "write()"],
            answer: 0
        },

        {
            question: "Which method selects an element by ID?",
            options: ["getClass()", "queryAll()", "selectID()", "getElementById()"],
            answer: 3
        },

        {
            question: "Which keyword is used for a condition?",
            options: ["if", "for", "let", "function"],
            answer: 0
        },

        {
            question: "Which method adds an item at the end of an array?",
            options: ["push()", "pop()", "shift()", "unshift()"],
            answer: 0
        },

        {
            question: "Which loop runs while a condition is true?",
            options: ["switch", "while", "if", "return"],
            answer: 1
        },

        {
            question: "Which method converts JSON text into an object?",
            options: ["JSON.stringify()", "JSON.convert()", "JSON.parse()", "JSON.object()"],
            answer: 2
        },

        {
            question: "Which event occurs when a button is clicked?",
            options: ["click", "change", "load", "scroll"],
            answer: 0
        },

        {
            question: "Which keyword creates a constant?",
            options: ["var", "let", "static", "const",],
            answer: 3
        }

    ],
    html: [
        {
            question: "What is the stand of HTML?",
            options: ["Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Transfer Markup Language",
                "Home Tool Markup Language"],
            answer: 0
        },
        {
            question: "Which tag is used to create a paragraph?",
            options: [
                "<h1>",
                "<p>",
                "<br>",
                "<div>"
            ],
            answer: 1
        },
        {
            question: "Which tag is used to insert an image?",
            options: [
                "<picture>",
                "<img>",
                "<image>",
                "<src>"
            ],
            answer: 1
        },
        {
            question: "Which tag creates the largest heading?",
            options: [
                "<h6>",
                "<h3>",
                "<h1>",
                "<h2>"
            ],
            answer: 2
        },
        {
            question: "Which attribute specifies the image location?",
            options: [
                "href",
                "alt",
                "src",
                "title"
            ],
            answer: 2
        },
        {
            question: "Which tag is used to create a hyperlink?",
            options: [
                "<a>",
                "<link>",
                "<href>",
                "<url>"
            ],
            answer: 0
        },
        {
            question: "Which tag creates an unordered list?",
            options: [
                "<ol>",
                "<ul>",
                "<li>",
                "<dl>"
            ],
            answer: 1
        },
        {
            question: "Which tag is used to create a table row?",
            options: [
                "<td>",
                "<th>",
                "<tr>",
                "<table>"
            ],
            answer: 2
        },
        {
            question: "HTML is a programming language.",
            options: [
                "True",
                "False"
            ],
            answer: 1
        },
        {
            question: "Which tag defines the title shown in the browser tab?",
            options: [
                "<head>",
                "<body>",
                "<title>",
                "<h1>"
            ],
            answer: 2
        }

    ],
    gk: [
        {
            question: "What is the capital of India?",
            options: ["Delhi", "Mumbai", "Ahmedabad", "Jaipur"],
            answer: 0
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Venus", "Jupiter", "Mars"],
            answer: 3
        },

        {
            question: "How many days are there in a week?",
            options: ["7", "5", "6", "8"],
            answer: 0
        },

        {
            question: "Which is the largest ocean?",
            options: ["Pacific Ocean", "Indian Ocean", "Atlantic Ocean", "Arctic Ocean"],
            answer: 0
        },

        {
            question: "How many colors are there in a rainbow?",
            options: ["7", "5", "6", "8"],
            answer: 0
        },

        {
            question: "Which animal is known as the King of the Jungle?",
            options: ["Lion", "Tiger", "Elephant", "Leopard"],
            answer: 0
        },

        {
            question: "Which gas do humans need to breathe?",
            options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
            answer: 0
        },

        {
            question: "Which is the fastest land animal?",
            options: ["Cheetah", "Lion", "Horse", "Tiger"],
            answer: 0
        },

        {
            question: "How many months are there in a year?",
            options: ["12", "10", "11", "13"],
            answer: 0
        },
        {
            question: "Which star is closest to Earth?",
            options: ["Sun", "Sirius", "Polaris", "Vega"],
            answer: 0
        }
    ]
};

startBtn.addEventListener("click", function () {
    let category = categorySelect.value;
    selectedQuestions = quizData[category];
    score = 0;
    currentQuestion = 0;
    startSection.classList.add("hidden");
    resultSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    showQuestion();
});

let answerSelected = false;

function showQuestion() {
    clearInterval(timer);
    let question = selectedQuestions[currentQuestion];
    answerSelected = false;
    questionNumber.innerHTML =
        "Question " + (currentQuestion + 1) +
        "/" + selectedQuestions.length;
    questionElement.textContent = question.question;
    optionsContainer.innerHTML = "";
    question.options.forEach(function (option, index) {
        let button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", function () {
            checkAnswer(index);
        });
        optionsContainer.appendChild(button);
    });
    startTimer();
}

function checkAnswer(selectedIndex) {
    if (answerSelected) {
        return;
    }
    answerSelected = true;
    clearInterval(timer);
    let question = selectedQuestions[currentQuestion];
    if (selectedIndex === question.answer) {
        score++;
    }
    let allButtons = optionsContainer.querySelectorAll("button");
    allButtons.forEach(function (btn, index) {
        if (index === selectedIndex) {
            btn.classList.add("selected");
        }
    });
}

function startTimer() {
    timeLeft = 15;
    timerElement.innerHTML = "Time: " + timeLeft + "s";
    timer = setInterval(function () {
        timeLeft--;
        timerElement.innerHTML = "Time: " + timeLeft + "s";
        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;
    if (currentQuestion < selectedQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}


function checkAnswer(selectedIndex) {

    let question = selectedQuestions[currentQuestion];
    if (selectedIndex === question.answer) {
        score++;
    }
    let allButtons = optionsContainer.querySelectorAll("button");
    allButtons.forEach(function (btn, index) {
        if (index === selectedIndex) {
            btn.disabled = true;
        }
    });
}

function startTimer() {
    timeLeft = 15;
    timerElement.innerHTML = "Time: " + timeLeft + "s";
    timer = setInterval(function () {
        timeLeft--;
        timerElement.innerHTML = "Time: " + timeLeft + "s";
        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}


function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;
    if (currentQuestion < selectedQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}
nextBtn.addEventListener("click", function () {
    nextQuestion();
});


function showResult() {
    clearInterval(timer);
    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");
    let total = selectedQuestions.length;
    let wrong = total - score;
    let percentage = (score / total) * 100;
    document.getElementById("totalQuestions").innerHTML = total;
    document.getElementById("correctAnswers").innerHTML = score;
    document.getElementById("wrongAnswers").innerHTML = wrong;
    document.getElementById("finalScore").innerHTML =
        "Score: " + score + " / " + total;
    document.getElementById("percentage").innerHTML =
        percentage + "%";
    saveHighScore();
}

function saveHighScore() {
    let oldScore = localStorage.getItem("highScore") || 0;
    if (score > Number(oldScore)) {
        localStorage.setItem("highScore", score);
    }
    updateHighScore();
}
function updateHighScore() {
    let bestScore = localStorage.getItem("highScore") || 0;
    document.getElementById("highScore").innerHTML =
        "High Score: " + bestScore;
}

restartBtn.addEventListener("click", function () {
    clearInterval(timer);
    resultSection.classList.add("hidden");
    startSection.classList.remove("hidden");
    updateHighScore();
});

updateHighScore();
