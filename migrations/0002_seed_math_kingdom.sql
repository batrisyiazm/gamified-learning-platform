
-- ==========================================
-- LEARNQUEST: MATH KINGDOM SEED DATA
-- 3 Missions | 9 Questions
-- ==========================================

PRAGMA foreign_keys = ON;

-- ==========================================
-- 1. CREATE MATHEMATICS SUBJECT
-- ==========================================

INSERT INTO subjects (name, description, icon, color)
SELECT
    'Mathematics',
    'Explore mathematical challenges through magical adventures.',
    '🏰',
    '#8B5CF6'
WHERE NOT EXISTS (
    SELECT 1 FROM subjects WHERE name = 'Mathematics'
);

-- ==========================================
-- 2. CREATE MISSION 1: CRYSTAL NUMBERS
-- ==========================================

INSERT INTO lessons (
    subject_id,
    title,
    description,
    content,
    difficulty,
    order_number,
    xp_reward,
    is_published
)
SELECT
    s.id,
    'The Crystal Numbers',
    'Help the castle wizard restore the missing crystal numbers.',
    'Learn addition and subtraction by solving magical mathematics challenges.',
    'beginner',
    1,
    50,
    1
FROM subjects s
WHERE s.name = 'Mathematics'
AND NOT EXISTS (
    SELECT 1 FROM lessons
    WHERE subject_id = s.id
    AND title = 'The Crystal Numbers'
);

-- ==========================================
-- 3. CREATE MISSION 2: SHAPE GUARDIANS
-- ==========================================

INSERT INTO lessons (
    subject_id,
    title,
    description,
    content,
    difficulty,
    order_number,
    xp_reward,
    is_published
)
SELECT
    s.id,
    'The Shape Guardians',
    'Discover the secrets of shapes hidden around the kingdom.',
    'Learn geometry, polygons, triangles and perimeter through magical challenges.',
    'beginner',
    2,
    75,
    1
FROM subjects s
WHERE s.name = 'Mathematics'
AND NOT EXISTS (
    SELECT 1 FROM lessons
    WHERE subject_id = s.id
    AND title = 'The Shape Guardians'
);

-- ==========================================
-- 4. CREATE MISSION 3: DRAGON'S CHALLENGE
-- ==========================================

INSERT INTO lessons (
    subject_id,
    title,
    description,
    content,
    difficulty,
    order_number,
    xp_reward,
    is_published
)
SELECT
    s.id,
    'The Dragon''s Challenge',
    'Solve multiplication puzzles to help Flame the Dragon.',
    'Practise multiplication using exciting dragon and treasure challenges.',
    'intermediate',
    3,
    100,
    1
FROM subjects s
WHERE s.name = 'Mathematics'
AND NOT EXISTS (
    SELECT 1 FROM lessons
    WHERE subject_id = s.id
    AND title = 'The Dragon''s Challenge'
);

-- ==========================================
-- 5. CREATE QUIZZES
-- ==========================================

INSERT INTO quizzes (lesson_id, title, description, passing_score, xp_reward)
SELECT
    l.id,
    l.title || ' Quiz',
    l.description,
    60,
    l.xp_reward
FROM lessons l
WHERE l.title IN (
    'The Crystal Numbers',
    'The Shape Guardians',
    'The Dragon''s Challenge'
)
AND NOT EXISTS (
    SELECT 1 FROM quizzes q
    WHERE q.lesson_id = l.id
    AND q.title = l.title || ' Quiz'
);

-- ==========================================
-- 6. CRYSTAL NUMBERS QUESTIONS
-- ==========================================

INSERT INTO questions (
    quiz_id,
    question_text,
    question_type,
    options,
    correct_answer,
    explanation,
    points,
    order_number
)
SELECT
    q.id,
    'The wizard has 12 magic crystals. He finds 8 more. How many crystals does he have?',
    'multiple_choice',
    '["18","20","22","24"]',
    '20',
    '12 + 8 = 20. The wizard now has 20 magic crystals!',
    1,
    1
FROM quizzes q
WHERE q.title = 'The Crystal Numbers Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 1
);

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'A treasure chest contains 45 gold coins. The wizard uses 17 coins. How many remain?',
    'multiple_choice',
    '["28","32","27","38"]',
    '28',
    '45 - 17 = 28. There are 28 gold coins remaining!',
    1,
    2
FROM quizzes q
WHERE q.title = 'The Crystal Numbers Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 2
);

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'A dragon collects 24 crystals in the morning and 19 in the evening. How many altogether?',
    'multiple_choice',
    '["33","41","43","45"]',
    '43',
    '24 + 19 = 43. The dragon collected 43 crystals!',
    1,
    3
FROM quizzes q
WHERE q.title = 'The Crystal Numbers Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 3
);

-- ==========================================
-- 7. SHAPE GUARDIANS QUESTIONS
-- ==========================================

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'A magical triangle has three equal sides. What type of triangle is it?',
    'multiple_choice',
    '["Scalene","Equilateral","Isosceles","Right-angled"]',
    'Equilateral',
    'An equilateral triangle has three equal sides and three equal angles.',
    1,
    1
FROM quizzes q
WHERE q.title = 'The Shape Guardians Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 1
);

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'How many sides does a hexagon have?',
    'multiple_choice',
    '["4","5","6","8"]',
    '6',
    'A hexagon is a polygon with six sides.',
    1,
    2
FROM quizzes q
WHERE q.title = 'The Shape Guardians Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 2
);

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'A square has a side length of 5 cm. What is its perimeter?',
    'multiple_choice',
    '["10 cm","15 cm","20 cm","25 cm"]',
    '20 cm',
    'A square has four equal sides. 5 x 4 = 20 cm.',
    1,
    3
FROM quizzes q
WHERE q.title = 'The Shape Guardians Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 3
);

-- ==========================================
-- 8. DRAGON'S CHALLENGE QUESTIONS
-- ==========================================

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'Flame collects 6 bags with 7 golden coins in each bag. How many coins does he have?',
    'multiple_choice',
    '["36","40","42","48"]',
    '42',
    '6 x 7 = 42. Flame has collected 42 golden coins!',
    1,
    1
FROM quizzes q
WHERE q.title = 'The Dragon''s Challenge Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 1
);

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'A dragon has 9 treasure boxes. Each box contains 8 gems. How many gems are there?',
    'multiple_choice',
    '["64","72","81","89"]',
    '72',
    '9 x 8 = 72. There are 72 gems altogether!',
    1,
    2
FROM quizzes q
WHERE q.title = 'The Dragon''s Challenge Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 2
);

INSERT INTO questions (
    quiz_id, question_text, question_type, options,
    correct_answer, explanation, points, order_number
)
SELECT
    q.id,
    'A castle has 12 towers. Each tower has 5 windows. How many windows are there?',
    'multiple_choice',
    '["50","55","60","65"]',
    '60',
    '12 x 5 = 60. The castle has 60 windows!',
    1,
    3
FROM quizzes q
WHERE q.title = 'The Dragon''s Challenge Quiz'
AND NOT EXISTS (
    SELECT 1 FROM questions
    WHERE quiz_id = q.id AND order_number = 3
);

-- ==========================================
-- END OF MIGRATION
-- ==========================================
