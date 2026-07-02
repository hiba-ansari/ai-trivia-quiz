package com.triviaquiz.controller;

import com.triviaquiz.model.Question;
import com.triviaquiz.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;
import java.util.NoSuchElementException;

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
        return questionService.getQuestionById(id)
                .map(question -> ResponseEntity.ok().body(question))
                .orElse(ResponseEntity.notFound().build());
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
    public ResponseEntity<Question> updateQuestion(
            @PathVariable Long id, 
            @Valid @RequestBody Question questionDetails) {
        try {
            Question updatedQuestion = questionService.updateQuestion(id, questionDetails);
            return ResponseEntity.ok(updatedQuestion);
        } catch (RuntimeException e) {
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
        try {
            questionService.deleteQuestion(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * Get a specified number of random questions.
     * @param count the number of random questions to retrieve
     * @return ResponseEntity containing a list of random questions
     */
    @GetMapping("/random/{count}")
    public ResponseEntity<List<Question>> getRandomQuestions(@PathVariable int count) {
        List<Question> questions = questionService.getRandomQuestions(count);
        return ResponseEntity.ok(questions);
    }
    
    /**
     * Get questions by category.
     * @param category the category to filter questions by
     * @return ResponseEntity containing a list of questions in the specified category
     */
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Question>> getQuestionsByCategory(@PathVariable String category) {
        List<Question> questions = questionService.getQuestionsByCategory(category);
        return ResponseEntity.ok(questions);
    }
    
    /**
     * Get questions by difficulty level.
     * @param difficulty the difficulty level to filter questions by
     * @return ResponseEntity containing a list of questions with the specified difficulty
     */
    @GetMapping("/difficulty/{difficulty}")
    public ResponseEntity<List<Question>> getQuestionsByDifficulty(@PathVariable String difficulty) {
        List<Question> questions = questionService.getQuestionsByDifficulty(difficulty);
        return ResponseEntity.ok(questions);
    }
}