// Function to show a specific section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// Quiz data
const rulesQuiz = [
    { question: "How does the king move?", options: ["One square in any direction", "Any number of squares diagonally", "In an L-shape"], answer: 0 },
    { question: "What is checkmate?", options: ["King in check with no escape", "King not in check", "A draw"], answer: 0 },
    { question: "How does a pawn capture?", options: ["Forward", "Diagonally", "Horizontally"], answer: 1 },
    { question: "What is castling?", options: ["King moves two squares, rook jumps over", "Pawn promotion", "En passant"], answer: 0 },
    { question: "How does the knight move?", options: ["Diagonally", "In an L-shape", "Horizontally"], answer: 1 },
    { question: "What is en passant?", options: ["Pawn captures another pawn that moved two squares", "King in check", "Rook move"], answer: 0 },
    { question: "How does the queen move?", options: ["Only diagonally", "Any direction, any number of squares", "Only forward"], answer: 1 },
    { question: "What is stalemate?", options: ["King in check, no moves", "No legal moves, king not in check", "Pawn promotion"], answer: 1 },
    { question: "How does the rook move?", options: ["Diagonally", "Horizontally or vertically", "In an L-shape"], answer: 1 },
    { question: "What is promotion?", options: ["Pawn becomes another piece", "King moves", "Bishop move"], answer: 0 }
];

const openingsQuiz = [
    { question: "What is the first move in the Sicilian Defense?", options: ["1. e4 e5", "1. e4 c5", "1. d4 d5"], answer: 1 },
    { question: "Which opening involves 1. e4 e5 2. Nf3 Nc6 3. Bc4?", options: ["Ruy Lopez", "Italian Game", "Scotch Game"], answer: 1 },
    { question: "What is the Queen's Gambit?", options: ["1. d4 d5 2. c4", "1. e4 e5 2. f4", "1. c4"], answer: 0 },
    { question: "Which defense starts with 1. e4 e6?", options: ["French Defense", "Caro-Kann", "Sicilian"], answer: 0 },
    { question: "What is the Reti Opening?", options: ["1. Nf3", "1. d4 Nf6 2. c4 g6", "1. e4 Nf6"], answer: 0 },
    { question: "Which opening is 1. e4 e5 2. Nf3 d6?", options: ["Philidor Defense", "Petroff", "Four Knights"], answer: 0 },
    { question: "What is the King's Indian Defense?", options: ["1. d4 Nf6 2. c4 g6", "1. e4 g6", "1. d4 f5"], answer: 0 },
    { question: "Which gambit is 1. e4 e5 2. f4?", options: ["King's Gambit", "Evans Gambit", "Blackmar-Diemer"], answer: 0 },
    { question: "What is the English Opening?", options: ["1. c4", "1. d4", "1. Nf3"], answer: 0 },
    { question: "Which defense is 1. e4 c6?", options: ["Caro-Kann", "French", "Pirc"], answer: 0 }
];

const tacticsQuiz = [
    { question: "What is a fork?", options: ["Attacking two pieces at once", "Trapping a piece", "Sacrificing a piece"], answer: 0 },
    { question: "What is a pin?", options: ["Moving a piece behind another", "Attacking a piece that can't move without exposing a more valuable one", "Capturing a piece"], answer: 1 },
    { question: "What is a skewer?", options: ["Attacking a valuable piece to force it to move, exposing another", "Forking two pieces", "Blocking a check"], answer: 0 },
    { question: "What is discovered attack?", options: ["Moving a piece to reveal an attack", "Capturing en passant", "Castling"], answer: 0 },
    { question: "What is a double check?", options: ["King attacked by two pieces at once", "Pawn promotion", "Stalemate"], answer: 0 },
    { question: "What is a zwischenzug?", options: ["An intermediate move", "A pawn move", "A rook move"], answer: 0 },
    { question: "What is a decoy?", options: ["Luring a piece to a square", "Attacking the king", "Defending a pawn"], answer: 0 },
    { question: "What is a windmill?", options: ["Repeated captures with a rook or queen", "Knight fork", "Bishop pin"], answer: 0 },
    { question: "What is a clearance sacrifice?", options: ["Sacrificing to clear a line", "Promoting a pawn", "Castling"], answer: 0 },
    { question: "What is a deflection?", options: ["Forcing a piece away from defense", "Attacking diagonally", "Moving a knight"], answer: 0 }
];

// Function to start a quiz
function startQuiz(type) {
    const quizData = type === 'rules' ? rulesQuiz : type === 'openings' ? openingsQuiz : tacticsQuiz;
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';
    let score = 0;
    let currentQuestion = 0;

    function displayQuestion() {
        if (currentQuestion >= quizData.length) {
            container.innerHTML = `<div class="quiz-result">Quiz Complete! Your score: ${score}/${quizData.length}</div>`;
            return;
        }
        const q = quizData[currentQuestion];
        container.innerHTML = `
            <div class="quiz-question">
                <p>${currentQuestion + 1}. ${q.question}</p>
                <div class="quiz-options">
                    ${q.options.map((option, index) => `<button onclick="checkAnswer(${index}, ${q.answer}, ${currentQuestion}, '${type}')">${option}</button>`).join('')}
                </div>
            </div>
        `;
    }

    displayQuestion();
}

// Function to check answer
function checkAnswer(selected, correct, questionIndex, type) {
    const quizData = type === 'rules' ? rulesQuiz : type === 'openings' ? openingsQuiz : tacticsQuiz;
    if (selected === correct) {
        alert('Correct!');
        score++;
    } else {
        alert('Wrong! The correct answer is: ' + quizData[questionIndex].options[correct]);
    }
    currentQuestion++;
    displayQuestion();
}