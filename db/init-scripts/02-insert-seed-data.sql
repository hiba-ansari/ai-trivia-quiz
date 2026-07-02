-- Insert sample questions for the trivia quiz application

-- General Knowledge Questions
INSERT INTO questions (question_text, option1, option2, option3, option4, correct_answer, difficulty_level, category) VALUES
('What is the capital of France?', 'London', 'Berlin', 'Paris', 'Madrid', 'Paris', 'EASY', 'Geography'),
('Which planet is known as the Red Planet?', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Mars', 'EASY', 'Science'),
('Who painted the Mona Lisa?', 'Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo', 'Leonardo da Vinci', 'MEDIUM', 'Art'),
('What is the largest mammal in the world?', 'Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus', 'Blue Whale', 'EASY', 'Science'),
('In which year did World War II end?', '1943', '1945', '1947', '1950', '1945', 'MEDIUM', 'History'),
('What is the chemical symbol for gold?', 'Go', 'Gd', 'Au', 'Ag', 'Au', 'EASY', 'Science'),
('Which ocean is the largest?', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean', 'Pacific Ocean', 'EASY', 'Geography'),
('Who wrote "Romeo and Juliet"?', 'Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain', 'William Shakespeare', 'EASY', 'Literature'),
('What is the tallest mountain in the world?', 'K2', 'Mount Kilimanjaro', 'Mount Everest', 'Matterhorn', 'Mount Everest', 'EASY', 'Geography'),
('How many elements are in the periodic table?', '92', '108', '118', '126', '118', 'MEDIUM', 'Science');

-- Sample user
INSERT INTO users (username, email, password_hash) VALUES 
('demo_user', 'demo@example.com', '$2b$12$LQv3c2peFMFFu1LyPrJA0OpkYzitHSswh7pEqF3SEr.nDeJEcVN.S');