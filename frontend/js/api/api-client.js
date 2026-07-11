class ApiClient {
    constructor(baseURL = '/api') {
        this.baseURL = baseURL;
    }

    async getQuestions(count = 10, category = null, difficulty = null) {
        try {
            // Build query parameters
            const params = new URLSearchParams();
            params.append('count', count);
            if (category) params.append('category', category);
            if (difficulty) params.append('difficulty', difficulty);
            
            const queryString = params.toString();
            const url = `${this.baseURL}/questions/random${queryString ? '?' + queryString : ''}`;
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching questions:', error);
            throw error;
        }
    }

    async getAllQuestions() {
        try {
            const response = await fetch(`${this.baseURL}/questions`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching all questions:', error);
            throw error;
        }
    }

    async getQuestionById(id) {
        try {
            const response = await fetch(`${this.baseURL}/questions/${id}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching question by id:', error);
            throw error;
        }
    }

    async createQuestion(questionData) {
        try {
            const response = await fetch(`${this.baseURL}/questions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(questionData)
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error creating question:', error);
            throw error;
        }
    }
    
    // New method to get questions by category
    async getQuestionsByCategory(category, count = 10) {
        try {
            const response = await fetch(`${this.baseURL}/questions/category/${category}?count=${count}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching questions by category:', error);
            throw error;
        }
    }
    
    // New method to get questions by difficulty
    async getQuestionsByDifficulty(difficulty, count = 10) {
        try {
            const response = await fetch(`${this.baseURL}/questions/difficulty/${difficulty}?count=${count}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching questions by difficulty:', error);
            throw error;
        }
    }
}

// Export the ApiClient for use in other modules
window.ApiClient = ApiClient;

// Create a global instance of the API client
const apiClient = new ApiClient();
window.apiClient = apiClient; // Make it globally accessible
