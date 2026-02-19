// Quiz Questions Array
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which programming language is known as the 'language of the web'?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 1
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Oracle", "Google"],
        correct: 1
    },
    {
        question: "What is the correct syntax for referring to an external script?",
        options: [
            "<script href='app.js'>",
            "<script name='app.js'>",
            "<script src='app.js'>",
            "<script file='app.js'>"
        ],
        correct: 2
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<style>", "<css>", "<script>", "<link>"],
        correct: 0
    },
    {
        question: "Which property is used to change the background color in CSS?",
        options: ["color", "bgcolor", "background-color", "bg-color"],
        correct: 2
    },
    {
        question: "What is the correct way to write a JavaScript array?",
        options: [
            "var colors = 'red', 'green', 'blue'",
            "var colors = (1:'red', 2:'green', 3:'blue')",
            "var colors = ['red', 'green', 'blue']",
            "var colors = {red, green, blue}"
        ],
        correct: 2
    },
    {
        question: "Which operator is used to assign a value to a variable?",
        options: ["*", "=", "-", "x"],
        correct: 1
    },
    {
        question: "How do you create a function in JavaScript?",
        options: [
            "function myFunction()",
            "function:myFunction()",
            "function = myFunction()",
            "create myFunction()"
        ],
        correct: 0
    }
];

// DOM Elements
const questionSection = document.getElementById('questionSection');
const resultSection = document.getElementById('resultSection');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const currentQuestionEl = document.getElementById('currentQuestion');
const totalQuestionsEl = document.getElementById('totalQuestions');
const finalScoreEl = document.getElementById('finalScore');
const scorePercentageEl = document.getElementById('scorePercentage');
const correctCountEl = document.getElementById('correctCount');
const wrongCountEl = document.getElementById('wrongCount');

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];

// Initialize Quiz
function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    userAnswers = [];
    totalQuestionsEl.textContent = quizQuestions.length;
    loadQuestion();
}

// Load Current Question
function loadQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    
    // Update question number
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    
    // Display question
    questionEl.textContent = currentQuestion.question;
    
    // Clear previous options
    optionsEl.innerHTML = '';
    selectedAnswer = null;
    nextBtn.disabled = true;
    
    // Create option buttons
    currentQuestion.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectAnswer(index));
        optionsEl.appendChild(optionDiv);
    });
}

// Handle Answer Selection
function selectAnswer(index) {
    const options = document.querySelectorAll('.option');
    
    // Remove previous selection
    options.forEach(opt => opt.classList.remove('selected'));
    
    // Mark new selection
    options[index].classList.add('selected');
    selectedAnswer = index;
    
    // Enable next button
    nextBtn.disabled = false;
}

// Next Question Handler
nextBtn.addEventListener('click', () => {
    if (selectedAnswer === null) return;
    
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // Show correct/wrong feedback
    options.forEach((opt, index) => {
        opt.classList.add('disabled');
        if (index === currentQuestion.correct) {
            opt.classList.add('correct');
        }
        if (index === selectedAnswer && selectedAnswer !== currentQuestion.correct) {
            opt.classList.add('wrong');
        }
    });
    
    // Store user answer
    userAnswers.push(selectedAnswer);
    
    // Update score
    if (selectedAnswer === currentQuestion.correct) {
        score++;
    }
    
    // Change button text and disable temporarily
    nextBtn.textContent = currentQuestionIndex < quizQuestions.length - 1 ? 'Next Question' : 'Show Results';
    nextBtn.disabled = true;
    
    // Move to next question or show results after delay
    setTimeout(() => {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < quizQuestions.length) {
            nextBtn.textContent = 'Next';
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
});

// Show Final Results
function showResults() {
    questionSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    
    const totalQuestions = quizQuestions.length;
    const wrongAnswers = totalQuestions - score;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    finalScoreEl.textContent = `${score}/${totalQuestions}`;
    scorePercentageEl.textContent = `${percentage}%`;
    correctCountEl.textContent = score;
    wrongCountEl.textContent = wrongAnswers;
}

// Restart Quiz
restartBtn.addEventListener('click', () => {
    resultSection.classList.add('hidden');
    questionSection.classList.remove('hidden');
    initQuiz();
});

// Initialize Quiz on Page Load
initQuiz();
