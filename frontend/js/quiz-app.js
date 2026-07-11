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

    // Global variables to maintain quiz state
    let currentQuestionIndex = 0;
    let score = 0;
    let quizQuestions = [];
    let selectedOption = null;
    let isFreePlayMode = false; // Track if we're in freeplay mode
    let answeredQuestions = []; // Track all answered questions for summary

    // Function to update player name in the UI
    function updatePlayerName(name) {
        if (playerNameDisplay) playerNameDisplay.textContent = name;
    }

    // Function to load a question into the UI
    function loadQuestion(index) {
        const question = quizQuestions[index];
        if (question) {
            // Clear the question container
            if (questionContainer) {
                questionContainer.innerHTML = '';
                
                // Create question text element with proper CSS classes
                const questionElement = document.createElement('h3');
                questionElement.id = 'question-text';
                questionElement.classList.add('question-text'); // Add CSS class
                questionElement.textContent = question.questionText;
                questionContainer.appendChild(questionElement);
                
                // Create options container with proper CSS classes
                const optionsContainerElement = document.createElement('div');
                optionsContainerElement.id = 'options-container';
                optionsContainerElement.classList.add('options-container');
                
                // Extract options from the question object
                const options = [
                    question.option1,
                    question.option2,
                    question.option3,
                    question.option4
                ].filter(opt => opt !== null && opt !== undefined); // Filter out any null/undefined options
                
                options.forEach(option => {
                    const optionElement = document.createElement('button');
                    optionElement.textContent = option;
                    optionElement.classList.add('option-button'); // Use correct CSS class name
                    optionElement.addEventListener('click', () => {
                        // Remove selected class and feedback classes from all options
                        optionsContainerElement.querySelectorAll('.option-button').forEach(btn => {
                            btn.classList.remove('selected', 'correct', 'incorrect');
                        });
                        
                        // Add selected class to the clicked option
                        optionElement.classList.add('selected');
                        
                        // Update the selectedOption variable
                        selectedOption = option;
                    });
                    optionsContainerElement.appendChild(optionElement);
                });
                
                questionContainer.appendChild(optionsContainerElement);
            }

            // Update question counter
            if (currentQuestionSpan) currentQuestionSpan.textContent = index + 1;
            
            // Show the next button if it exists
            if (nextQuestionBtn) {
                nextQuestionBtn.classList.remove('hidden');
            }
        }
    }

    // Function to handle the next question logic
    function nextQuestion() {
        if (isFreePlayMode) {
            // In freeplay mode, fetch a new random question instead of moving to the next one
            const category = localStorage.getItem('lastCategory') || null;
            const difficulty = localStorage.getItem('lastDifficulty') || null;
            
            apiClient.getQuestions(1, category, difficulty)
                .then(questions => {
                    if (questions && questions.length > 0) {
                        // Replace the current question with a new one
                        quizQuestions[currentQuestionIndex] = questions[0];
                        loadQuestion(currentQuestionIndex);
                    } else {
                        // If no new question available, show a message
                        if (questionContainer) {
                            questionContainer.innerHTML = '<p>No more questions available. Consider changing your filters.</p>';
                        }
                    }
                })
                .catch(error => {
                    console.error('Error fetching new question for freeplay:', error);
                });
        } else {
            // Standard mode - move to the next question
            const currentQuestion = quizQuestions[currentQuestionIndex]; // Changed from 'questions' to 'quizQuestions'
            
            // Apply visual feedback to the selected option
            const optionsContainerElement = document.getElementById('options-container');
            if (optionsContainerElement && selectedOption) {
                const optionButtons = optionsContainerElement.querySelectorAll('.option-button');
                optionButtons.forEach(button => {
                    if (button.textContent === selectedOption) {
                        if (selectedOption === currentQuestion.correctAnswer) {
                            button.classList.add('correct');
                        } else {
                            button.classList.add('incorrect');
                            
                            // Highlight the correct answer
                            const correctButton = Array.from(optionButtons).find(btn => 
                                btn.textContent === currentQuestion.correctAnswer
                            );
                            if (correctButton) {
                                correctButton.classList.add('correct');
                            }
                        }
                    }
                });
            }
            
            // Track the answered question with player's answer and correct answer
            const answeredQuestion = {
                question: currentQuestion.questionText,
                playerAnswer: selectedOption,
                correctAnswer: currentQuestion.correctAnswer,
                isCorrect: selectedOption && selectedOption === currentQuestion.correctAnswer
            };
            answeredQuestions.push(answeredQuestion);
            
            // Check if answer is correct
            if (selectedOption && selectedOption === currentQuestion.correctAnswer) {
                score++;
            }
            
            currentQuestionIndex++;
            
            if (currentQuestionIndex < quizQuestions.length) {
                // Wait a bit to show the feedback before loading the next question
                setTimeout(() => {
                    loadQuestion(currentQuestionIndex);
                }, 1000); // Show feedback for 1 second before moving to next question
            } else {
                // Show results after a short delay to allow visual feedback to be seen
                setTimeout(() => {
                    showResults();
                }, 1000);
            }
        }
    }

    // Function to show the results of the quiz
    function showResults() {
        if (isFreePlayMode) {
            // Don't show results in freeplay mode, just allow continuing
            if (quizSection) quizSection.classList.add('hidden');
            if (welcomeSection) welcomeSection.classList.remove('hidden');
            alert('Free Play Mode - You can continue playing without tracking your score!');
            return;
        }
        
        // Standard mode - show results with summary
        if (quizSection) quizSection.classList.add('hidden');
        if (resultsSection) resultsSection.classList.remove('hidden');
        
        if (finalScoreSpan) finalScoreSpan.textContent = score;
        if (totalPossibleSpan) totalPossibleSpan.textContent = quizQuestions.length;
        
        // Create and display the game summary
        const resultsContainer = document.querySelector('#results-section');
        if (resultsContainer) {
            // Create summary HTML
            let summaryHtml = '<h3>Game Summary</h3>';
            summaryHtml += '<div class="summary-container">';
            
            answeredQuestions.forEach((item, index) => {
                const correctnessClass = item.isCorrect ? 'correct-answer' : 'incorrect-answer';
                summaryHtml += `
                    <div class="summary-item ${correctnessClass}">
                        <p class="question-number">Question ${index + 1}:</p>
                        <p class="question-text">${item.question}</p>
                        <p class="player-answer">Your Answer: ${item.playerAnswer || 'No answer'}</p>
                        <p class="correct-answer">Correct Answer: ${item.correctAnswer}</p>
                    </div>
                `;
            });
            
            summaryHtml += '</div>';
            
            // Find or create a summary section in the results
            let summaryDiv = resultsContainer.querySelector('.game-summary');
            if (!summaryDiv) {
                summaryDiv = document.createElement('div');
                summaryDiv.className = 'game-summary';
                resultsContainer.appendChild(summaryDiv);
            }
            summaryDiv.innerHTML = summaryHtml;
        }
    }

    // Function to restart the quiz
    function restartQuiz() {
        // Reset quiz state
        currentQuestionIndex = 0;
        score = 0;
        quizQuestions = [];
        selectedOption = null;
        answeredQuestions = []; // Reset the answered questions array
        
        // Hide results section and show welcome section
        if (resultsSection) resultsSection.classList.add('hidden');
        if (welcomeSection) welcomeSection.classList.remove('hidden');
        
        // Restore last used settings if available
        const lastPlayerName = localStorage.getItem('lastPlayerName');
        const lastCategory = localStorage.getItem('lastCategory');
        const lastDifficulty = localStorage.getItem('lastDifficulty');
        const lastNumQuestions = localStorage.getItem('lastNumQuestions');
        const lastGameMode = localStorage.getItem('lastGameMode');
        
        if (lastPlayerName) playerNameInput.value = lastPlayerName;
        if (lastCategory) categorySelect.value = lastCategory;
        if (lastDifficulty) difficultySelect.value = lastDifficulty;
        if (lastNumQuestions) numQuestionsInput.value = lastNumQuestions;
        if (lastGameMode) gameModeSelect.value = lastGameMode;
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
            answeredQuestions = []; // Reset the answered questions array
            
            // Hide quiz section and show welcome section
            if (quizSection) quizSection.classList.add('hidden');
            if (welcomeSection) welcomeSection.classList.remove('hidden');
            
            // Restore last used settings if available
            const lastPlayerName = localStorage.getItem('lastPlayerName');
            const lastCategory = localStorage.getItem('lastCategory');
            const lastDifficulty = localStorage.getItem('lastDifficulty');
            const lastNumQuestions = localStorage.getItem('lastNumQuestions');
            const lastGameMode = localStorage.getItem('lastGameMode');
            
            if (lastPlayerName) playerNameInput.value = lastPlayerName;
            if (lastCategory) categorySelect.value = lastCategory;
            if (lastDifficulty) difficultySelect.value = lastDifficulty;
            if (lastNumQuestions) numQuestionsInput.value = lastNumQuestions;
            if (lastGameMode) gameModeSelect.value = lastGameMode;
        }
    }

    // Function to start the quiz
    function startQuiz() {
        // Get values from the setup form
        const playerName = document.getElementById('player-name-input').value || 'Guest';
        const category = document.getElementById('category-select').value || null;
        const difficulty = document.getElementById('difficulty-select').value || null;
        const numQuestions = parseInt(document.getElementById('num-questions').value) || 5;
        const gameMode = document.getElementById('game-mode').value || 'standard'; // Get game mode

        // Save values to preserve them when returning to start screen
        localStorage.setItem('lastPlayerName', playerName);
        localStorage.setItem('lastCategory', category);
        localStorage.setItem('lastDifficulty', difficulty);
        localStorage.setItem('lastNumQuestions', numQuestions);
        localStorage.setItem('lastGameMode', gameMode); // Save game mode

        // Save player name to localStorage and update UI
        localStorage.setItem('playerName', playerName);
        updatePlayerName(playerName);

        // Show loading state
        const questionContainer = document.getElementById('question-container');
        if (questionContainer) questionContainer.innerHTML = '<p>Loading questions...</p>';
        
        // Update question counter based on game mode
        if (currentQuestionSpan) currentQuestionSpan.textContent = '1';
        if (totalQuestionsSpan) {
            if (gameMode === 'freeplay') {
                totalQuestionsSpan.textContent = '?'; // Indicate unlimited in freeplay mode
            } else {
                totalQuestionsSpan.textContent = numQuestions;
            }
        }

        console.log('Starting quiz with parameters:', { playerName, category, difficulty, numQuestions, gameMode }); // Debug log

        // Reset the answered questions array for a new quiz
        answeredQuestions = [];

        // Fetch questions with filters
        apiClient.getQuestions(gameMode === 'freeplay' ? 20 : numQuestions, category, difficulty) // Fetch more for freeplay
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
                                    <p><strong>Available difficulties:</strong> Easy, Medium, Hard</p>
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
                isFreePlayMode = gameMode === 'freeplay'; // Track if we're in freeplay mode

                // Update total questions display based on game mode
                if (totalQuestionsSpan) {
                    if (isFreePlayMode) {
                        totalQuestionsSpan.textContent = '?'; // Indicate unlimited in freeplay mode
                    } else {
                        totalQuestionsSpan.textContent = questions.length;
                    }
                }
                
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

    // Event listeners for buttons
    startQuizBtn.addEventListener('click', startQuiz);
    restartQuizBtn.addEventListener('click', restartQuiz);
    nextQuestionBtn.addEventListener('click', nextQuestion);
    exitQuizBtn.addEventListener('click', exitQuiz);
});
