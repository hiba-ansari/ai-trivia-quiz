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
    const exitQuizBtn = document.getElementById('exit-quiz-btn'); // Added exit button reference

    // Quiz state
    let quizQuestions = []; // Changed from 'questions' to 'quizQuestions' for consistency
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;
    let playerName = 'Guest'; // Default player name
    const apiClient = new window.ApiClient();

    // Function to update player name in the UI
    function updatePlayerName(name) {
        const playerNameSpan = document.getElementById('player-name');
        if (playerNameSpan) {
            playerNameSpan.textContent = name || 'Guest';
        }
    }
    
    // Update player name to default or from localStorage
    const savedName = localStorage.getItem('playerName') || 'Guest';
    updatePlayerName(savedName);
    
    // Functions
    function startQuiz() {
        // Get values from the setup form
        const playerName = document.getElementById('player-name-input').value || 'Guest';
        const category = document.getElementById('category-select').value || null;
        const difficulty = document.getElementById('difficulty-select').value || null;
        const numQuestions = parseInt(document.getElementById('num-questions').value) || 5;

        // Save values to preserve them when returning to start screen
        localStorage.setItem('lastPlayerName', playerName);
        localStorage.setItem('lastCategory', category);
        localStorage.setItem('lastDifficulty', difficulty);
        localStorage.setItem('lastNumQuestions', numQuestions);

        // Save player name to localStorage and update UI
        localStorage.setItem('playerName', playerName);
        updatePlayerName(playerName);

        // Show loading state
        const questionContainer = document.getElementById('question-container');
        if (questionContainer) questionContainer.innerHTML = '<p>Loading questions...</p>';
        
        // Update question counter with actual number of questions
        if (currentQuestionSpan) currentQuestionSpan.textContent = '1';
        if (totalQuestionsSpan) totalQuestionsSpan.textContent = numQuestions;

        console.log('Starting quiz with parameters:', { playerName, category, difficulty, numQuestions }); // Debug log

        // Fetch questions with filters
        apiClient.getQuestions(numQuestions, category, difficulty)
            .then(questions => {
                console.log('Received questions from API:', questions); // Debug log
                if (!Array.isArray(questions) || questions.length === 0) {
                    // Handle case where no questions match the criteria
                    if (questionContainer) {
                        questionContainer.innerHTML = `
                            <div class="no-questions-message">
                                <p>No questions available with the selected criteria.</p>
                                <p>Please try different category or difficulty settings.</p>
                            </div>
                        `;
                    }
                    
                    // Provide suggestions based on available data
                    setTimeout(() => {
                        if (questionContainer) {
                            questionContainer.innerHTML += `
                                <div class="available-options-hint">
                                    <p><strong>Available categories:</strong> Geography, Science, Art, History, Literature</p>
                                    <p><strong>Available difficulties:</strong> Easy, Medium (no Hard questions in database)</p>
                                </div>
                            `;
                        }
                    }, 1000);
                    
                    return; // Exit early since no questions are available
                }
                
                // Initialize quiz state
                currentQuestionIndex = 0;
                score = 0;
                quizQuestions = questions; // Store the fetched questions
                
                // Update total questions display
                if (totalQuestionsSpan) totalQuestionsSpan.textContent = questions.length;
                
                // Show quiz section and load first question
                if (welcomeSection) welcomeSection.classList.add('hidden');
                if (quizSection) quizSection.classList.remove('hidden');
                loadQuestion(currentQuestionIndex);
            })
            .catch(error => {
                console.error('Error starting quiz:', error); // Enhanced error logging
                if (questionContainer) {
                    questionContainer.innerHTML = `<p>Error loading questions: ${error.message}</p>`;
                }
            });
    }

    function loadQuestion() {
        console.log('loadQuestion called with currentQuestionIndex:', currentQuestionIndex); // Debug log
        console.log('quizQuestions array:', quizQuestions); // Debug log
        
        // Safety check: ensure questions array exists and has items
        if (!quizQuestions || !Array.isArray(quizQuestions) || quizQuestions.length === 0) {
            console.error('Questions array is not properly initialized:', quizQuestions);
            if (questionContainer) questionContainer.innerHTML = '<p>Error: No questions available.</p>';
            return;
        }

        console.log('Current question index vs questions length:', currentQuestionIndex, '>=', quizQuestions.length); // Debug log
        
        if (currentQuestionIndex >= quizQuestions.length) {
            console.log('Reached end of questions, showing results'); // Debug log
            showResults();
            return;
        }

        const question = quizQuestions[currentQuestionIndex]; // Changed from 'questions' to 'quizQuestions'
        
        // Safety check: ensure question object exists and has required properties
        if (!question) {
            console.error('Question object is undefined at index:', currentQuestionIndex);
            if (questionContainer) questionContainer.innerHTML = '<p>Error: Current question is unavailable.</p>';
            return;
        }

        console.log('Loading question:', question); // Debug log

        // Create the question display dynamically within the question-container
        if (questionContainer) {
            // Create question HTML structure
            let questionHtml = `<h3>${question.questionText}</h3>`;
            questionHtml += `<div class="options-container">`;
            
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

            console.log('Options array:', options); // Debug log

            // Safety check: ensure options array is not empty
            if (options.length === 0) {
                console.error('No options found for question:', question);
                questionContainer.innerHTML = '<p>Error: No options available for this question.</p>';
                return;
            }

            // Additional safety check: ensure options is an array before calling forEach
            if (!options || !Array.isArray(options)) {
                console.error('Options is not an array:', options, 'for question:', question);
                questionContainer.innerHTML = '<p>Error: Invalid options format for this question.</p>';
                return;
            }

            // Add options as buttons
            options.forEach((option, index) => {
                questionHtml += `<button class="option-button" data-index="${index}">${option}</button>`;
            });
            
            questionHtml += `</div>`;
            
            // Insert the question HTML into the container
            questionContainer.innerHTML = questionHtml;
            
            // Add event listeners to the dynamically created buttons
            const optionButtons = questionContainer.querySelectorAll('.option-button');
            optionButtons.forEach((button, index) => {
                button.addEventListener('click', () => {
                    // Remove selected class from all buttons
                    optionButtons.forEach(btn => btn.classList.remove('selected'));
                    
                    // Add selected class to clicked button
                    button.classList.add('selected');
                    selectedOption = options[index];
                    
                    // Enable next button
                    if (nextQuestionBtn) nextQuestionBtn.classList.remove('hidden');
                });
            });
            
            console.log('Added question and options to container'); // Debug log
        }

        if (currentQuestionSpan) {
            currentQuestionSpan.textContent = currentQuestionIndex + 1;
            console.log('Set question counter:', currentQuestionIndex + 1); // Debug log
        }

        // Reset selection state
        selectedOption = null;
        if (nextQuestionBtn) {
            nextQuestionBtn.classList.add('hidden');
            console.log('Hidden next button'); // Debug log
        }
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
        if (nextQuestionBtn) nextQuestionBtn.classList.remove('hidden');
    }

    function nextQuestion() {
        const currentQuestion = quizQuestions[currentQuestionIndex]; // Changed from 'questions' to 'quizQuestions'
        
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

        if (currentQuestionIndex < quizQuestions.length) { // Changed from 'questions' to 'quizQuestions'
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
        if (finalScoreSpan) finalScoreSpan.textContent = score;
        if (totalPossibleSpan) totalPossibleSpan.textContent = quizQuestions.length; // Changed from 'questions' to 'quizQuestions'

        if (quizSection) quizSection.classList.add('hidden');
        if (resultsSection) resultsSection.classList.remove('hidden');
    }
    
    function resetQuiz() {
        // Reset game state
        currentQuestionIndex = 0;
        score = 0;
        quizQuestions = [];
        
        // Show welcome section and hide quiz and results sections
        if (welcomeSection) welcomeSection.classList.remove('hidden');
        if (quizSection) quizSection.classList.add('hidden');
        if (resultsSection) resultsSection.classList.add('hidden');
        
        // Reset question counter
        if (currentQuestionSpan) currentQuestionSpan.textContent = '1';
        if (totalQuestionsSpan) totalQuestionsSpan.textContent = '5';
        
        // Clear question container
        if (questionContainer) questionContainer.innerHTML = '';
        
        // Pre-fill player name if previously entered
        const savedName = localStorage.getItem('playerName');
        if (savedName) {
            if (playerNameInput) playerNameInput.value = savedName;
            updatePlayerName(savedName);
        }
    }

    // Function to exit the current quiz and return to start screen
    function exitQuiz() {
        // Confirm with user before exiting
        if (confirm("Are you sure you want to exit the current quiz? Your progress will be lost.")) {
            // Reset quiz state
            currentQuestionIndex = 0;
            score = 0;
            quizQuestions = [];
            selectedOption = null;
            
            // Hide quiz section and show welcome section
            if (quizSection) quizSection.classList.add('hidden');
            if (welcomeSection) welcomeSection.classList.remove('hidden');
            
            // Restore last used settings if available
            const lastPlayerName = localStorage.getItem('lastPlayerName');
            const lastCategory = localStorage.getItem('lastCategory');
            const lastDifficulty = localStorage.getItem('lastDifficulty');
            const lastNumQuestions = localStorage.getItem('lastNumQuestions');
            
            if (lastPlayerName) playerNameInput.value = lastPlayerName;
            if (lastCategory) categorySelect.value = lastCategory;
            if (lastDifficulty) difficultySelect.value = lastDifficulty;
            if (lastNumQuestions) numQuestionsInput.value = lastNumQuestions;
        }
    }

    // Event listeners
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', startQuiz);
    }

    if (restartQuizBtn) {
        restartQuizBtn.addEventListener('click', () => {
            // Reset results section and go back to quiz
            if (resultsSection) resultsSection.classList.add('hidden');
            if (quizSection) quizSection.classList.remove('hidden');
            // Restart the quiz with the same parameters
            startQuiz();
        });
    }
    
    // Add event listener for exit button
    if (exitQuizBtn) {
        exitQuizBtn.addEventListener('click', exitQuiz);
    }

    nextQuestionBtn.addEventListener('click', nextQuestion);
    playerNameInput.addEventListener('change', function() {
        const name = playerNameInput.value || 'Guest';
        updatePlayerName(name);
    });
});