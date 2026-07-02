package com.triviaquiz.controller;

import com.triviaquiz.model.Question;
import com.triviaquiz.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import java.util.List;

/**
 * REST controller for managing trivia quiz questions.
 * Provides endpoints for CRUD operations and specialized question queries.
 */
@RestController
@RequestMapping("/api/questions")
@CrossOrigin(origins = "*")
public class QuestionController {
    
    @Autowired
    private QuestionService questionService;
    
    /**
     * Retrieve all questions from the database.
     * @return ResponseEntity containing a list of all questions
     */
    @GetMapping
    public ResponseEntity<List<Question>> getAllQuestions() {
        List<Question> questions = questionService.getAllQuestions();
        return ResponseEntity.ok(questions);
    }
    
    /**
     * Retrieve a specific question by its ID.
     * @param id the ID of the question to retrieve
     * @return ResponseEntity containing the question if found, or 404 Not Found
     */
    @GetMapping("/{id}")
    public ResponseEntity<Question> getQuestionById(@PathVariable Long id) {
        Question question = questionService.getQuestionById(id);
        if (question != null) {
            return ResponseEntity.ok(question);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * Create a new question.
     * @param question the question object to create
     * @return ResponseEntity containing the created question with 200 OK status
     */
    @PostMapping
    public ResponseEntity<Question> createQuestion(@Valid @RequestBody Question question) {
        Question savedQuestion = questionService.saveQuestion(question);
        return ResponseEntity.ok(savedQuestion);
    }
    
    /**
     * Update an existing question.
     * @param id the ID of the question to update
     * @param questionDetails the updated question data
     * @return ResponseEntity containing the updated question if successful, or 404 Not Found
     */
    @PutMapping("/{id}")
    public ResponseEntity<Question> updateQuestion(@PathVariable Long id, @Valid @RequestBody Question questionDetails) {
        if (questionService.getQuestionById(id) != null) {
            questionDetails.setId(id);
            Question updatedQuestion = questionService.saveQuestion(questionDetails);
            return ResponseEntity.ok(updatedQuestion);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * Delete a question by its ID.
     * @param id the ID of the question to delete
     * @return ResponseEntity with 200 OK status if deletion was successful, or 404 Not Found
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteQuestion(@PathVariable Long id) {
        if (questionService.getQuestionById(id) != null) {
            questionService.deleteQuestion(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * Get a specified number of random questions, with optional filtering by category and difficulty.
     * @param count the number of random questions to retrieve (default: 5)
     * @param category optional category to filter by
     * @param difficulty optional difficulty level to filter by
     * @return ResponseEntity containing a list of random questions matching the criteria
     */
    @GetMapping("/random")
    public ResponseEntity<List<Question>> getRandomQuestionsWithFilters(
            @RequestParam(defaultValue = "5") int count,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String difficulty) {
        List<Question> questions = questionService.getRandomQuestionsWithFilters(count, category, difficulty);
        return ResponseEntity.ok(questions);
    }
    
    /**
     * Get questions by category with optional limit.
     * @param category the category to filter questions by
     * @param count the maximum number of questions to return (default: 10)
     * @return ResponseEntity containing a list of questions in the specified category
     */
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Question>> getQuestionsByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "10") int count) {
        List<Question> questions = questionService.getQuestionsByCategory(category, count);
        return ResponseEntity.ok(questions);
    }
    
    /**
     * Get questions by difficulty level with optional limit.
     * @param difficulty the difficulty level to filter questions by
     * @param count the maximum number of questions to return (default: 10)
     * @return ResponseEntity containing a list of questions with the specified difficulty
     */
    @GetMapping("/difficulty/{difficulty}")
    public ResponseEntity<List<Question>> getQuestionsByDifficulty(
            @PathVariable String difficulty,
            @RequestParam(defaultValue = "10") int count) {
        List<Question> questions = questionService.getQuestionsByDifficulty(difficulty, count);
        return ResponseEntity.ok(questions);
    }
    
    // Endpoint for getting a specific number of random questions without filters
    @GetMapping("/random/{count}")
    public ResponseEntity<List<Question>> getRandomQuestions(@PathVariable int count) {
        List<Question> questions = questionService.getRandomQuestions(count);
        return ResponseEntity.ok(questions);
    }
}