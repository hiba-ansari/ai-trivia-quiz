document.addEventListener('DOMContentLoaded', function() {
    // DOM element references - moved to top of DOMContentLoaded callback
    const welcomeSection = document.getElementById('welcome-section');
    const quizSection = document.getElementById('quiz-section');
    const resultsSection = document.getElementById('results-section');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const restartQuizBtn = document.getElementById('restart-quiz-btn');
    const questionContainer = document.getElementById('question-container');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextQuestionBtn = document.getElementById('next-question-btn');
    const currentQuestionSpan = document.getElementById('current-question');
    const totalQuestionsSpan = document.getElementById('total-questions');
    const finalScoreSpan = document.getElementById('final-score');
    const totalPossibleSpan = document.getElementById('total-possible');
    const playerNameInput = document.getElementById('player-name-input');
    const playerNameDisplay = document.getElementById('player-name');
    const categorySelect = document.getElementById('category-select');
    const difficultySelect = document.getElementById('difficulty-select');
    const numQuestionsInput = document.getElementById('num-questions');
    const gameModeSelect = document.getElementById('game-mode'); // Added game mode reference
    const exitQuizBtn = document.getElementById('exit-quiz-btn'); // Added exit button reference