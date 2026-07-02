document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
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

    // Quiz state
    let questions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;
    const apiClient = new window.ApiClient();

    // Event listeners
    startQuizBtn.addEventListener('click', startQuiz);
    restartQuizBtn.addEventListener('click', startQuiz);
    nextQuestionBtn.addEventListener('click', nextQuestion);

    // Functions
    async function startQuiz() {
        try {
            // Fetch questions from the backend
            questions = await apiClient.getQuestions(5); // Get 5 random questions
            currentQuestionIndex = 0;
            score = 0;
            selectedOption = null;

            // Update total questions count
            totalQuestionsSpan.textContent = questions.length;

            // Show quiz section and hide others
            welcomeSection.classList.add('hidden');
            resultsSection.classList.add('hidden');
            quizSection.classList.remove('hidden');

            // Load first question
            loadQuestion();
        } catch (error) {
            console.error('Error starting quiz:', error);
            alert('Failed to load quiz questions. Please try again.');
        }
    }

    function loadQuestion() {
        // Safety check: ensure questions array exists and has items
        if (!questions || !Array.isArray(questions) || questions.length === 0) {
            console.error('Questions array is not properly initialized:', questions);
            optionsContainer.innerHTML = '<p>Error: No questions available.</p>';
            return;
        }

        if (currentQuestionIndex >= questions.length) {
            showResults();
            return;
        }

        const question = questions[currentQuestionIndex];
        
        // Safety check: ensure question object exists and has required properties
        if (!question) {
            console.error('Question object is undefined at index:', currentQuestionIndex);
            optionsContainer.innerHTML = '<p>Error: Current question is unavailable.</p>';
            return;
        }

        questionText.textContent = question.questionText;
        currentQuestionSpan.textContent = currentQuestionIndex + 1;

        // Clear previous options
        optionsContainer.innerHTML = '';

        // Determine how options are provided in the question object
        let options = [];
        if (question.options && Array.isArray(question.options)) {
            // If options are provided as an array
            options = [...question.options]; // Create a copy to avoid potential mutation
        } else {
            // If options are provided as individual properties
            options = [
                question.option1,
                question.option2,
                question.option3,
                question.option4
            ].filter(option => option !== undefined && option !== null); // Filter out undefined/null values
        }

        // Safety check: ensure options array is not empty
        if (options.length === 0) {
            console.error('No options found for question:', question);
            optionsContainer.innerHTML = '<p>Error: No options available for this question.</p>';
            return;
        }

        // Additional safety check: ensure options is an array before calling forEach
        if (!options || !Array.isArray(options)) {
            console.error('Options is not an array:', options, 'for question:', question);
            optionsContainer.innerHTML = '<p>Error: Invalid options format for this question.</p>';
            return;
        }

        options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.textContent = option;
            button.dataset.index = index;
            button.addEventListener('click', () => selectOption(button, option));
            optionsContainer.appendChild(button);
        });

        // Reset selection state
        selectedOption = null;
        nextQuestionBtn.classList.add('hidden');
    }

    function selectOption(button, optionText) {
        // Remove selected class from all buttons
        document.querySelectorAll('.option-button').forEach(btn => {
            btn.classList.remove('selected');
        });

        // Add selected class to clicked button
        button.classList.add('selected');
        selectedOption = optionText;

        // Enable next button
        nextQuestionBtn.classList.remove('hidden');
    }

    function nextQuestion() {
        const currentQuestion = questions[currentQuestionIndex];
        
        // Check if the selected answer is correct
        if (selectedOption === currentQuestion.correctAnswer) {
            score++;
        }

        // Disable all option buttons after moving to next question
        document.querySelectorAll('.option-button').forEach(btn => {
            btn.disabled = true;
            
            // Highlight correct and incorrect answers
            if (btn.textContent === currentQuestion.correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.classList.contains('selected')) {
                btn.classList.add('incorrect');
            }
        });

        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            setTimeout(() => {
                loadQuestion();
            }, 1000); // Wait 1 second before loading next question
        } else {
            setTimeout(() => {
                showResults();
            }, 1000); // Wait 1 second before showing results
        }
    }

    function showResults() {
        finalScoreSpan.textContent = score;
        totalPossibleSpan.textContent = questions.length;

        quizSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');
    }
});