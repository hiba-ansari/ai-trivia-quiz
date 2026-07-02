package com.triviaquiz.service;

import com.triviaquiz.model.Question;
import com.triviaquiz.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.transaction.Transactional;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@Transactional
public class QuestionService {
    
    @Autowired
    private QuestionRepository questionRepository;
    
    @PersistenceContext
    private EntityManager entityManager;
    
    public List<Question> getAllQuestions() {
        return questionRepository.findAll();
    }
    
    public Question getQuestionById(Long id) {
        return questionRepository.findById(id).orElse(null);
    }
    
    public Question saveQuestion(Question question) {
        return questionRepository.save(question);
    }
    
    public Question updateQuestion(Long id, Question questionDetails) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + id));
        
        question.setQuestionText(questionDetails.getQuestionText());
        question.setOption1(questionDetails.getOption1());
        question.setOption2(questionDetails.getOption2());
        question.setOption3(questionDetails.getOption3());
        question.setOption4(questionDetails.getOption4());
        question.setCorrectAnswer(questionDetails.getCorrectAnswer());
        question.setDifficultyLevel(questionDetails.getDifficultyLevel());
        question.setCategory(questionDetails.getCategory());

        return questionRepository.save(question);
    }
    
    public void deleteQuestion(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + id));
        questionRepository.delete(question);
    }
    
    public List<Question> getRandomQuestions(int count) {
        List<Question> allQuestions = questionRepository.findAll();
        Random random = new Random();
        return allQuestions.stream()
                .sorted((q1, q2) -> random.nextInt())
                .limit(count)
                .collect(Collectors.toList());
    }
    
    public List<Question> getRandomQuestionsWithFilters(int count, String category, String difficulty) {
        // Build dynamic query based on filters
        StringBuilder jpql = new StringBuilder("SELECT q FROM Question q WHERE 1=1");
        if (category != null && !category.isEmpty()) {
            jpql.append(" AND q.category = :category");
        }
        if (difficulty != null && !difficulty.isEmpty()) {
            jpql.append(" AND q.difficultyLevel = :difficulty");
        }
        
        javax.persistence.Query query = entityManager.createQuery(jpql.toString(), Question.class);
        
        if (category != null && !category.isEmpty()) {
            query.setParameter("category", category);
        }
        if (difficulty != null && !difficulty.isEmpty()) {
            query.setParameter("difficulty", difficulty);
        }
        
        List<Question> filteredQuestions = query.getResultList();
        
        // Shuffle and limit results
        Random random = new Random();
        return filteredQuestions.stream()
                .sorted((q1, q2) -> random.nextInt())
                .limit(count)
                .collect(Collectors.toList());
    }
    
    public List<Question> getQuestionsByCategory(String category, int count) {
        List<Question> questions = questionRepository.findByCategory(category);
        Random random = new Random();
        return questions.stream()
                .sorted((q1, q2) -> random.nextInt())
                .limit(count)
                .collect(Collectors.toList());
    }
    
    public List<Question> getQuestionsByDifficulty(String difficulty, int count) {
        List<Question> questions = questionRepository.findByDifficultyLevel(difficulty);
        Random random = new Random();
        return questions.stream()
                .sorted((q1, q2) -> random.nextInt())
                .limit(count)
                .collect(Collectors.toList());
    }
}