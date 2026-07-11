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
('How many elements are in the periodic table?', '92', '108', '118', '126', '118', 'MEDIUM', 'Science'),

-- Additional Geography Questions (EASY)
('What is the smallest country in the world?', 'Monaco', 'Vatican City', 'San Marino', 'Liechtenstein', 'Vatican City', 'EASY', 'Geography'),
('Which river is the longest in the world?', 'Amazon River', 'Mississippi River', 'Nile River', 'Yangtze River', 'Nile River', 'EASY', 'Geography'),
('In which continent is the Sahara Desert located?', 'Asia', 'South America', 'Africa', 'Australia', 'Africa', 'EASY', 'Geography'),
('What is the capital of Japan?', 'Seoul', 'Beijing', 'Tokyo', 'Bangkok', 'Tokyo', 'EASY', 'Geography'),
('Which country is known as the Land of the Rising Sun?', 'China', 'Thailand', 'Japan', 'South Korea', 'Japan', 'EASY', 'Geography'),
('What is the largest desert in the world?', 'Gobi Desert', 'Sahara Desert', 'Antarctica', 'Arabian Desert', 'Antarctica', 'EASY', 'Geography'),
('Which is the largest continent by area?', 'Europe', 'Africa', 'Asia', 'North America', 'Asia', 'EASY', 'Geography'),
('What is the capital of Australia?', 'Sydney', 'Melbourne', 'Canberra', 'Perth', 'Canberra', 'EASY', 'Geography'),
('Which country has the most natural lakes?', 'Canada', 'Russia', 'United States', 'Finland', 'Canada', 'EASY', 'Geography'),
('What is the highest waterfall in the world?', 'Niagara Falls', 'Victoria Falls', 'Angel Falls', 'Iguazu Falls', 'Angel Falls', 'EASY', 'Geography'),

-- Additional Geography Questions (MEDIUM)
('Which country has the most time zones?', 'Russia', 'United States', 'France', 'China', 'France', 'MEDIUM', 'Geography'),
('What is the driest place on Earth?', 'Sahara Desert', 'Atacama Desert', 'Death Valley', 'Mojave Desert', 'Atacama Desert', 'MEDIUM', 'Geography'),
('Which sea has no coastline?', 'Dead Sea', 'Caspian Sea', 'Sargasso Sea', 'Aral Sea', 'Sargasso Sea', 'MEDIUM', 'Geography'),
('What is the world''s longest mountain range?', 'Himalayas', 'Rocky Mountains', 'Andes', 'Alps', 'Andes', 'MEDIUM', 'Geography'),
('Which country is the largest by land area?', 'Russia', 'Canada', 'China', 'United States', 'Russia', 'MEDIUM', 'Geography'),
('What is the deepest part of the ocean called?', 'Mariana Trench', 'Puerto Rico Trench', 'Tonga Trench', 'Philippine Trench', 'Mariana Trench', 'MEDIUM', 'Geography'),
('Which African country was formerly known as Abyssinia?', 'Ethiopia', 'Somalia', 'Kenya', 'Uganda', 'Ethiopia', 'MEDIUM', 'Geography'),
('What is the smallest independent country?', 'Monaco', 'Vatican City', 'Nauru', 'Tuvalu', 'Vatican City', 'MEDIUM', 'Geography'),
('Which country has the most islands?', 'Norway', 'Sweden', 'Finland', 'Indonesia', 'Sweden', 'MEDIUM', 'Geography'),
('What is the largest island in the Mediterranean?', 'Sicily', 'Sardinia', 'Cyprus', 'Corsica', 'Sicily', 'MEDIUM', 'Geography'),

-- Additional Geography Questions (HARD)
('What is the only country that borders the United Kingdom?', 'France', 'Belgium', 'Netherlands', 'Spain', 'France', 'HARD', 'Geography'),
('Which country has the most active volcanoes?', 'Indonesia', 'United States', 'Japan', 'Philippines', 'Indonesia', 'HARD', 'Geography'),
('What is the world''s largest non-continental island?', 'Greenland', 'New Guinea', 'Borneo', 'Madagascar', 'Greenland', 'HARD', 'Geography'),
('Which river flows northward through Egypt?', 'Niger River', 'Blue Nile', 'White Nile', 'River Nile', 'River Nile', 'HARD', 'Geography'),
('What is the world''s largest coral reef system?', 'Raffles Reef', 'Great Barrier Reef', 'Belize Barrier Reef', 'Red Sea Coral Reef', 'Great Barrier Reef', 'HARD', 'Geography'),
('Which country has the world''s largest population of wild camels?', 'Australia', 'Saudi Arabia', 'Mongolia', 'Sudan', 'Australia', 'HARD', 'Geography'),
('What is the world''s largest hot desert?', 'Arabian Desert', 'Sahara Desert', 'Gobi Desert', 'Kalahari Desert', 'Sahara Desert', 'HARD', 'Geography'),
('Which country is known as the "Land of a Thousand Lakes"?', 'Finland', 'Canada', 'Norway', 'Sweden', 'Finland', 'HARD', 'Geography'),
('What is the world''s largest landlocked country?', 'Kazakhstan', 'Mongolia', 'Chad', 'Niger', 'Kazakhstan', 'HARD', 'Geography'),
('Which is the world''s deepest lake?', 'Lake Baikal', 'Caspian Sea', 'Lake Tanganyika', 'Lake Superior', 'Lake Baikal', 'HARD', 'Geography'),

-- Additional Science Questions (EASY)
('What gas do plants absorb from the atmosphere?', 'Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen', 'Carbon Dioxide', 'EASY', 'Science'),
('What is the hardest natural substance on Earth?', 'Gold', 'Iron', 'Diamond', 'Platinum', 'Diamond', 'EASY', 'Science'),
('How many bones are in the human body?', '106', '206', '306', '406', '206', 'EASY', 'Science'),
('What is the chemical formula for water?', 'H2O', 'CO2', 'NaCl', 'O2', 'H2O', 'EASY', 'Science'),
('What is the nearest star to Earth?', 'Proxima Centauri', 'Sun', 'Alpha Centauri', 'Betelgeuse', 'Sun', 'EASY', 'Science'),
('What is the main gas found in the Earth''s atmosphere?', 'Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen', 'Nitrogen', 'EASY', 'Science'),
('What is the study of mushrooms called?', 'Mycology', 'Botany', 'Zoology', 'Entomology', 'Mycology', 'EASY', 'Science'),
('What is the fastest land animal?', 'Lion', 'Cheetah', 'Leopard', 'Tiger', 'Cheetah', 'EASY', 'Science'),
('What is the most abundant element in the universe?', 'Helium', 'Oxygen', 'Hydrogen', 'Carbon', 'Hydrogen', 'EASY', 'Science'),
('How many teeth does an adult human have?', '28', '30', '32', '34', '32', 'EASY', 'Science'),

-- Additional Science Questions (MEDIUM)
('What is the pH level of pure water?', '6', '7', '8', '9', '7', 'MEDIUM', 'Science'),
('What is the atomic number of carbon?', '4', '6', '8', '10', '6', 'MEDIUM', 'Science'),
('What is the speed of light in a vacuum?', '299,792 km/s', '300,000 km/s', '250,000 km/s', '275,000 km/s', '299,792 km/s', 'MEDIUM', 'Science'),
('What is the most electronegative element?', 'Fluorine', 'Oxygen', 'Chlorine', 'Nitrogen', 'Fluorine', 'MEDIUM', 'Science'),
('What is the largest organ in the human body?', 'Liver', 'Brain', 'Skin', 'Heart', 'Skin', 'MEDIUM', 'Science'),
('What is the scientific name for the process by which plants make food?', 'Respiration', 'Photosynthesis', 'Transpiration', 'Digestion', 'Photosynthesis', 'MEDIUM', 'Science'),
('What is the most common type of star in the Milky Way?', 'Red giants', 'White dwarfs', 'Red dwarfs', 'Blue giants', 'Red dwarfs', 'MEDIUM', 'Science'),
('What is the smallest bone in the human body?', 'Stapes', 'Incus', 'Malleus', 'Radius', 'Stapes', 'MEDIUM', 'Science'),
('What is the chemical symbol for silver?', 'Si', 'Ag', 'Au', 'S', 'Ag', 'MEDIUM', 'Science'),
('What is the term for a group of atoms bonded together?', 'Element', 'Compound', 'Molecule', 'Ion', 'Molecule', 'MEDIUM', 'Science'),

-- Additional Science Questions (HARD)
('What is the term for the bending of light as it passes from one medium to another?', 'Reflection', 'Refraction', 'Diffraction', 'Interference', 'Refraction', 'HARD', 'Science'),
('What is the half-life of Carbon-14?', '5,730 years', '1,280 years', '24,100 years', '4,470 years', '5,730 years', 'HARD', 'Science'),
('What is the most abundant protein in the human body?', 'Collagen', 'Actin', 'Myosin', 'Keratin', 'Collagen', 'HARD', 'Science'),
('What is the temperature of absolute zero in Celsius?', '-273.15°C', '-250°C', '-200°C', '-300°C', '-273.15°C', 'HARD', 'Science'),
('What is the heaviest naturally occurring element?', 'Uranium', 'Plutonium', 'Osmium', 'Gold', 'Uranium', 'HARD', 'Science'),
('What is the term for a substance that speeds up a chemical reaction without being consumed?', 'Promoter', 'Catalyst', 'Inhibitor', 'Accelerator', 'Catalyst', 'HARD', 'Science'),
('What is the name of the theory that describes the behavior of subatomic particles?', 'Relativity', 'Quantum Mechanics', 'Classical Mechanics', 'Thermodynamics', 'Quantum Mechanics', 'HARD', 'Science'),
('What is the most abundant metal in the Earth''s crust?', 'Iron', 'Aluminum', 'Calcium', 'Sodium', 'Aluminum', 'HARD', 'Science'),
('What is the medical term for the voice box?', 'Pharynx', 'Larynx', 'Trachea', 'Epiglottis', 'Larynx', 'HARD', 'Science'),
('What is the SI unit of electrical capacitance?', 'Ohm', 'Farad', 'Volt', 'Ampere', 'Farad', 'HARD', 'Science'),

-- Additional Art Questions (EASY)
('Who painted "The Starry Night"?', 'Pablo Picasso', 'Vincent van Gogh', 'Claude Monet', 'Salvador Dali', 'Vincent van Gogh', 'EASY', 'Art'),
('What is the famous art museum located in Paris?', 'Metropolitan Museum', 'British Museum', 'Louvre Museum', 'Hermitage Museum', 'Louvre Museum', 'EASY', 'Art'),
('Who sculpted "David"?', 'Michelangelo', 'Donatello', 'Bernini', 'Rodin', 'Michelangelo', 'EASY', 'Art'),
('What is the art movement associated with Pablo Picasso?', 'Impressionism', 'Cubism', 'Surrealism', 'Expressionism', 'Cubism', 'EASY', 'Art'),
('Who painted "The Last Supper"?', 'Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Donatello', 'Leonardo da Vinci', 'EASY', 'Art'),
('What is the Japanese art of paper folding called?', 'Origami', 'Calligraphy', 'Sumi-e', 'Ikebana', 'Origami', 'EASY', 'Art'),
('What is the traditional Chinese painting technique using black ink?', 'Watercolor', 'Sumi-e', 'Acrylic', 'Oil painting', 'Sumi-e', 'EASY', 'Art'),
('Who painted "The Persistence of Memory"?', 'Pablo Picasso', 'Salvador Dali', 'Henri Matisse', 'Paul Cezanne', 'Salvador Dali', 'EASY', 'Art'),
('What is the Renaissance period roughly dated?', '1300-1500', '1400-1600', '1500-1700', '1600-1800', '1400-1600', 'EASY', 'Art'),
('What type of paint is made by mixing pigment with egg yolk?', 'Oil paint', 'Watercolor', 'Tempera', 'Acrylic', 'Tempera', 'EASY', 'Art'),

-- Additional Art Questions (MEDIUM)
('Who painted "Guernica"?', 'Salvador Dali', 'Pablo Picasso', 'Joan Miro', 'Francisco Goya', 'Pablo Picasso', 'MEDIUM', 'Art'),
('What is the name of the artistic movement that emerged in New York in the 1940s?', 'Pop Art', 'Abstract Expressionism', 'Minimalism', 'Conceptual Art', 'Abstract Expressionism', 'MEDIUM', 'Art'),
('Who created the sculpture "The Thinker"?', 'Auguste Rodin', 'Michelangelo', 'Donatello', 'Alberto Giacometti', 'Auguste Rodin', 'MEDIUM', 'Art'),
('What is the term for a painting technique using pure colors applied side by side?', 'Pointillism', 'Impasto', 'Glazing', 'Scumbling', 'Pointillism', 'MEDIUM', 'Art'),
('Who painted "The Birth of Venus"?', 'Leonardo da Vinci', 'Sandro Botticelli', 'Raphael', 'Titian', 'Sandro Botticelli', 'MEDIUM', 'Art'),
('What is the name of the art movement led by Marcel Duchamp?', 'Dadaism', 'Surrealism', 'Futurism', 'Cubism', 'Dadaism', 'MEDIUM', 'Art'),
('What is the technique of painting on wet plaster called?', 'Fresco', 'Tempera', 'Encaustic', 'Gouache', 'Fresco', 'MEDIUM', 'Art'),
('Who is considered the father of Impressionism?', 'Edgar Degas', 'Pierre-Auguste Renoir', 'Camille Pissarro', 'Claude Monet', 'Claude Monet', 'MEDIUM', 'Art'),
('What is the name of the artistic style characterized by geometric shapes?', 'Cubism', 'Fauvism', 'Expressionism', 'Futurism', 'Cubism', 'MEDIUM', 'Art'),
('Who painted "The Scream"?', 'Edvard Munch', 'Vincent van Gogh', 'Paul Gauguin', 'Henri de Toulouse-Lautrec', 'Edvard Munch', 'MEDIUM', 'Art'),

-- Additional Art Questions (HARD)
('Who painted "Las Meninas" (The Maids of Honor)?', 'Diego Velázquez', 'Francisco Goya', 'El Greco', 'Pablo Picasso', 'Diego Velázquez', 'HARD', 'Art'),
('What is the name of the art movement that preceded Cubism?', 'Fauvism', 'Expressionism', 'Analytical Art', 'Synthetic Art', 'Fauvism', 'HARD', 'Art'),
('Who created the sculpture "The Burghers of Calais"?', 'Auguste Rodin', 'Alberto Giacometti', 'Henry Moore', 'Barbara Hepworth', 'Auguste Rodin', 'HARD', 'Art'),
('What is the name of the art technique that creates an illusion of depth using light and shadow?', 'Chiaroscuro', 'Sfumato', 'Impasto', 'Trompe-l''oeil', 'Chiaroscuro', 'HARD', 'Art'),
('Which artist is known for his drip painting technique?', 'Jackson Pollock', 'Mark Rothko', 'Willem de Kooning', 'Franz Kline', 'Jackson Pollock', 'HARD', 'Art'),
('What is the name of the art movement founded by André Breton?', 'Surrealism', 'Dadaism', 'Futurism', 'Constructivism', 'Surrealism', 'HARD', 'Art'),
('Who designed the Sydney Opera House?', 'Frank Lloyd Wright', 'I.M. Pei', 'Jørn Utzon', 'Louis Kahn', 'Jørn Utzon', 'HARD', 'Art'),
('What is the name of Caravaggio''s technique of dramatic illumination?', 'Chiaroscuro', 'Sfumato', 'Tenebrism', 'Contrapposto', 'Tenebrism', 'HARD', 'Art'),
('Who painted "The School of Athens"?', 'Raphael', 'Michelangelo', 'Leonardo da Vinci', 'Donatello', 'Raphael', 'HARD', 'Art'),
('What is the name of the art movement that emerged in 1960s Britain and America?', 'Pop Art', 'Op Art', 'Minimalism', 'Conceptual Art', 'Pop Art', 'HARD', 'Art'),

-- Additional History Questions (EASY)
('In which year did Christopher Columbus discover America?', '1492', '1498', '1502', '1507', '1492', 'EASY', 'History'),
('Who was the first President of the United States?', 'Thomas Jefferson', 'George Washington', 'John Adams', 'Benjamin Franklin', 'George Washington', 'EASY', 'History'),
('Which ancient wonder of the world was located in Alexandria?', 'Colossus of Rhodes', 'Lighthouse of Alexandria', 'Pyramids of Giza', 'Hanging Gardens of Babylon', 'Lighthouse of Alexandria', 'EASY', 'History'),
('What was the name of the ship that brought the Pilgrims to America?', 'Santa Maria', 'Mayflower', 'Endeavour', 'Victoria', 'Mayflower', 'EASY', 'History'),
('Who was the leader of the Soviet Union during World War II?', 'Stalin', 'Lenin', 'Khrushchev', 'Brezhnev', 'Stalin', 'EASY', 'History'),
('In which year did the Berlin Wall fall?', '1987', '1989', '1991', '1993', '1989', 'EASY', 'History'),
('Which Egyptian queen was married to Julius Caesar and Mark Antony?', 'Nefertiti', 'Hatshepsut', 'Cleopatra', 'Isis', 'Cleopatra', 'EASY', 'History'),
('What was the period of worldwide economic depression called?', 'Roaring Twenties', 'Great Depression', 'Dust Bowl', 'New Deal', 'Great Depression', 'EASY', 'History'),
('Which war lasted from 1914 to 1918?', 'World War I', 'World War II', 'Korean War', 'Vietnam War', 'World War I', 'EASY', 'History'),
('Who invented the printing press?', 'Galileo Galilei', 'Johannes Gutenberg', 'Leonardo da Vinci', 'Isaac Newton', 'Johannes Gutenberg', 'EASY', 'History'),

-- Additional History Questions (MEDIUM)
('Which dynasty built the Great Wall of China?', 'Tang Dynasty', 'Song Dynasty', 'Ming Dynasty', 'Han Dynasty', 'Ming Dynasty', 'MEDIUM', 'History'),
('What was the name of the policy of openness introduced by Mikhail Gorbachev?', 'Perestroika', 'Glasnost', 'Intelligentsia', 'Collectivization', 'Glasnost', 'MEDIUM', 'History'),
('Who was the first woman to win a Nobel Prize?', 'Marie Curie', 'Rosalind Franklin', 'Barbara McClintock', 'Dorothy Hodgkin', 'Marie Curie', 'MEDIUM', 'History'),
('What was the name of the meeting of Allied leaders in 1945 to determine post-war Europe?', 'Yalta Conference', 'Potsdam Conference', 'Tehran Conference', 'Casablanca Conference', 'Yalta Conference', 'MEDIUM', 'History'),
('Which empire was ruled by Suleiman the Magnificent?', 'Roman Empire', 'Ottoman Empire', 'Byzantine Empire', 'Persian Empire', 'Ottoman Empire', 'MEDIUM', 'History'),
('What was the primary cause of the Black Death in medieval Europe?', 'Bacteria', 'Virus', 'Famine', 'War', 'Bacteria', 'MEDIUM', 'History'),
('Who led the nonviolent resistance movement in India?', 'Subhas Chandra Bose', 'Jawaharl Lal Nehru', 'Mahatma Gandhi', 'B.R. Ambedkar', 'Mahatma Gandhi', 'MEDIUM', 'History'),
('What was the name of the economic crisis in Germany that contributed to Hitler''s rise?', 'Weimar Crisis', 'Hyperinflation', 'Great Depression', 'Locarno Pact', 'Hyperinflation', 'MEDIUM', 'History'),
('Which treaty ended World War I?', 'Treaty of Versailles', 'Treaty of Westphalia', 'Treaty of Paris', 'Treaty of London', 'Treaty of Versailles', 'MEDIUM', 'History'),
('Who was the pharaoh when Tutankhamun died?', 'Akhenaten', 'Ay', 'Horemheb', 'Ramesses II', 'Ay', 'MEDIUM', 'History'),

-- Additional History Questions (HARD)
('Who was the last Tsar of Russia?', 'Alexander III', 'Nicholas II', 'Peter III', 'Constantine Pavlovich', 'Nicholas II', 'HARD', 'History'),
('In which year did the Mongol Empire reach its greatest territorial extent?', '1250', '1279', '1300', '1340', '1279', 'HARD', 'History'),
('Who was the first Emperor of Rome?', 'Julius Caesar', 'Augustus', 'Tiberius', 'Caligula', 'Augustus', 'HARD', 'History'),
('What was the name of the plague that devastated Europe in the 14th century?', 'Spanish Flu', 'Black Death', 'Great Plague', 'Justinian Plague', 'Black Death', 'HARD', 'History'),
('Which battle is considered the turning point of the American Civil War?', 'Battle of Antietam', 'Battle of Gettysburg', 'Battle of Vicksburg', 'Battle of Atlanta', 'Battle of Gettysburg', 'HARD', 'History'),
('Who was the architect of the Palace of Versailles?', 'André Le Nôtre', 'Jules Hardouin-Mansart', 'Louis Le Vau', 'François d''Orbay', 'Jules Hardouin-Mansart', 'HARD', 'History'),
('What was the original name of the city of Istanbul?', 'Constantinople', 'Byzantium', 'Troy', 'Ankara', 'Constantinople', 'HARD', 'History'),
('Which civilization developed the first known writing system?', 'Egyptians', 'Sumerians', 'Chinese', 'Indus Valley', 'Sumerians', 'HARD', 'History'),
('Who was the leader of the Mongol Empire when it conquered Baghdad in 1258?', 'Genghis Khan', 'Kublai Khan', 'Hulagu Khan', 'Batu Khan', 'Hulagu Khan', 'HARD', 'History'),
('What was the name of the treaty that ended the Crimean War in 1856?', 'Treaty of Paris', 'Treaty of Vienna', 'Treaty of Constantinople', 'Treaty of London', 'Treaty of Paris', 'HARD', 'History'),

-- Additional Literature Questions (EASY)
('Who wrote "Pride and Prejudice"?', 'Charlotte Bronte', 'Emily Bronte', 'Jane Austen', 'Mary Shelley', 'Jane Austen', 'EASY', 'Literature'),
('What is the name of Harry Potter''s pet owl?', 'Crookshanks', 'Scabbers', 'Hedwig', 'Errol', 'Hedwig', 'EASY', 'Literature'),
('Who wrote "To Kill a Mockingbird"?', 'Harper Lee', 'Toni Morrison', 'Maya Angelou', 'Alice Walker', 'Harper Lee', 'EASY', 'Literature'),
('What is the name of the detective in Arthur Conan Doyle''s stories?', 'Hercule Poirot', 'Miss Marple', 'Sherlock Holmes', 'Sam Spade', 'Sherlock Holmes', 'EASY', 'Literature'),
('Who wrote "1984" and "Animal Farm"?', 'Aldous Huxley', 'Ray Bradbury', 'George Orwell', 'Thomas More', 'George Orwell', 'EASY', 'Literature'),
('What is the first book in "The Lord of the Rings" series?', 'The Two Towers', 'The Return of the King', 'The Fellowship of the Ring', 'The Hobbit', 'The Fellowship of the Ring', 'EASY', 'Literature'),
('Who wrote "The Adventures of Tom Sawyer"?', 'Mark Twain', 'Jack London', 'Ernest Hemingway', 'F. Scott Fitzgerald', 'Mark Twain', 'EASY', 'Literature'),
('What is the fictional land where "The Lion, the Witch and the Wardrobe" takes place?', 'Wonderland', 'Narnia', 'Middle-earth', 'Oz', 'Narnia', 'EASY', 'Literature'),
('Who wrote "The Great Gatsby"?', 'Ernest Hemingway', 'F. Scott Fitzgerald', 'John Steinbeck', 'Arthur Miller', 'F. Scott Fitzgerald', 'EASY', 'Literature'),
('What is the name of the whale in Herman Melville''s novel?', 'Moby Dick', 'Shamu', 'Wilhelm', 'Sperm', 'Moby Dick', 'EASY', 'Literature'),

-- Additional Literature Questions (MEDIUM)
('Who wrote "The Divine Comedy"?', 'Geoffrey Chaucer', 'Dante Alighieri', 'Petrarch', 'Boccaccio', 'Dante Alighieri', 'MEDIUM', 'Literature'),
('What is the name of the protagonist in "Crime and Punishment"?', 'Alexei Karamazov', 'Raskolnikov', 'Prince Myshkin', 'Ivan Karamazov', 'Raskolnikov', 'MEDIUM', 'Literature'),
('Who wrote "One Hundred Years of Solitude"?', 'Mario Vargas Llosa', 'Gabriel Garcia Marquez', 'Pablo Neruda', 'Octavio Paz', 'Gabriel Garcia Marquez', 'MEDIUM', 'Literature'),
('What is the subtitle of Mary Shelley''s "Frankenstein"?', 'The Modern Prometheus', 'The Modern Zeus', 'The Modern Adam', 'The Modern Lucifer', 'The Modern Prometheus', 'MEDIUM', 'Literature'),
('Who wrote "The Waste Land"?', 'W.B. Yeats', 'T.S. Eliot', 'Ezra Pound', 'Virginia Woolf', 'T.S. Eliot', 'MEDIUM', 'Literature'),
('What is the name of the main character in "Don Quixote"?', 'Sancho Panza', 'Don Quixote', 'Dulcinea', 'Rocinante', 'Don Quixote', 'MEDIUM', 'Literature'),
('Who wrote "The Metamorphosis"?', 'Franz Kafka', 'Thomas Mann', 'Hermann Hesse', 'Robert Musil', 'Franz Kafka', 'MEDIUM', 'Literature'),
('What is the name of the ship in "Treasure Island"?', 'Hispaniola', 'Adventure', 'Black Pearl', 'Jolly Roger', 'Hispaniola', 'MEDIUM', 'Literature'),
('Who wrote "Waiting for Godot"?', 'Samuel Beckett', 'Eugene Ionesco', 'Jean Genet', 'Harold Pinter', 'Samuel Beckett', 'MEDIUM', 'Literature'),
('What is the title of the sequel to "Alice''s Adventures in Wonderland"?', 'Through the Looking-Glass', 'Alice Through Time', 'Alice in Dreamland', 'More Adventures of Alice', 'Through the Looking-Glass', 'MEDIUM', 'Literature'),

-- Additional Literature Questions (HARD)
('Who wrote the poem "Paradise Lost"?', 'John Donne', 'John Milton', 'Geoffrey Chaucer', 'William Blake', 'John Milton', 'HARD', 'Literature'),
('What is the name of the protagonist in James Joyce''s "Ulysses"?', 'Stephen Dedalus', 'Leopold Bloom', 'Molly Bloom', 'Buck Mulligan', 'Leopold Bloom', 'HARD', 'Literature'),
('Who wrote "The Sound and the Fury"?', 'William Faulkner', 'Ernest Hemingway', 'F. Scott Fitzgerald', 'John Steinbeck', 'William Faulkner', 'HARD', 'Literature'),
('What is the original language of "Don Quixote"?', 'French', 'Italian', 'Spanish', 'Portuguese', 'Spanish', 'HARD', 'Literature'),
('Who wrote the play "Waiting for Godot"?', 'Samuel Beckett', 'Eugene Ionesco', 'Jean-Paul Sartre', 'Albert Camus', 'Samuel Beckett', 'HARD', 'Literature'),
('What is the name of the fictional language created by J.R.R. Tolkien?', 'Elvish', 'Klingon', 'Dothraki', 'Valyrian', 'Elvish', 'HARD', 'Literature'),
('Who wrote the novel "In Search of Lost Time"?', 'Marcel Proust', 'Victor Hugo', 'Gustave Flaubert', 'Émile Zola', 'Marcel Proust', 'HARD', 'Literature'),
('What is the name of the technique where a narrator''s thoughts are presented in a continuous flow?', 'Free verse', 'Inner monologue', 'Stream of consciousness', 'Interior monologue', 'Stream of consciousness', 'HARD', 'Literature'),
('Who is the author of "The Canterbury Tales"?', 'Geoffrey Chaucer', 'William Shakespeare', 'John Milton', 'Edmund Spenser', 'Geoffrey Chaucer', 'HARD', 'Literature'),
('What is the name of the Russian literary technique meaning "form-shattering"?', 'Realism', 'Socialist Realism', 'Formalism', 'Avant-garde', 'Formalism', 'HARD', 'Literature');

-- Sample user
INSERT INTO users (username, email, password_hash) VALUES 
('demo_user', 'demo@example.com', '$2b$12$LQv3c2peFMFFu1LyPrJA0OpkYzitHSswh7pEqF3SEr.nDeJEcVN.S');