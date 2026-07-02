class ApiClient {
    constructor(baseURL = 'http://localhost:8080/api') {
        this.baseURL = baseURL;
    }

    async getQuestions(count = 10) {
        try {
            const response = await fetch(`${this.baseURL}/questions/random/${count}`);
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
}

// Export the ApiClient for use in other modules
window.ApiClient = ApiClient;