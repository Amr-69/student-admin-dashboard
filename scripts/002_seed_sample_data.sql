-- Seed sample data for testing

-- Insert sample users
INSERT INTO users (id, email, name, role, student_id) VALUES
    ('550e8400-e29b-41d4-a716-446655440001', 'instructor@university.edu', 'Dr. Sarah Johnson', 'instructor', NULL),
    ('550e8400-e29b-41d4-a716-446655440002', 'ahmed.hassan@university.edu', 'Ahmed Hassan', 'student', 'CS2021001'),
    ('550e8400-e29b-41d4-a716-446655440003', 'fatima.alzahra@university.edu', 'Fatima Al-Zahra', 'student', 'CS2021002'),
    ('550e8400-e29b-41d4-a716-446655440004', 'omar.khaled@university.edu', 'Omar Khaled', 'student', 'CS2021003'),
    ('550e8400-e29b-41d4-a716-446655440005', 'layla.ibrahim@university.edu', 'Layla Ibrahim', 'student', 'CS2021004'),
    ('550e8400-e29b-41d4-a716-446655440006', 'yusuf.ali@university.edu', 'Yusuf Ali', 'student', 'CS2021005'),
    ('550e8400-e29b-41d4-a716-446655440007', 'nour.mahmoud@university.edu', 'Nour Mahmoud', 'student', 'CS2021006'),
    ('550e8400-e29b-41d4-a716-446655440008', 'karim.farouk@university.edu', 'Karim Farouk', 'student', 'CS2021007'),
    ('550e8400-e29b-41d4-a716-446655440009', 'maryam.saleh@university.edu', 'Maryam Saleh', 'student', 'CS2021008')
ON CONFLICT (email) DO NOTHING;

-- Insert sample exams
INSERT INTO exams (id, title, description, duration_minutes, start_date, start_time, end_date, end_time, visibility, allow_review, show_results, is_active, created_by) VALUES
    ('660e8400-e29b-41d4-a716-446655440001', 'Midterm Programming Exam', 'Comprehensive exam covering programming fundamentals, data structures, and algorithms', 120, '2024-02-15', '09:00:00', '2024-02-15', '11:00:00', 'all', true, true, true, '550e8400-e29b-41d4-a716-446655440001'),
    ('660e8400-e29b-41d4-a716-446655440002', 'Lab Practical Assessment', 'Hands-on coding assessment focusing on problem-solving and implementation skills', 180, '2024-02-20', '14:00:00', '2024-02-20', '17:00:00', 'all', true, true, true, '550e8400-e29b-41d4-a716-446655440001'),
    ('660e8400-e29b-41d4-a716-446655440003', 'Final Project Presentation', 'Individual project presentation and Q&A session', 60, '2024-04-05', '09:00:00', '2024-04-05', '10:00:00', 'selected', false, true, false, '550e8400-e29b-41d4-a716-446655440001')
ON CONFLICT (id) DO NOTHING;

-- Insert sample questions for Midterm Programming Exam
INSERT INTO questions (id, exam_id, question_text, question_type, options, correct_answer, points, question_order) VALUES
    ('770e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'What is the time complexity of binary search in a sorted array?', 'mcq', '["O(n)", "O(log n)", "O(n²)", "O(1)"]', '1', 5, 1),
    ('770e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', 'Explain the difference between a stack and a queue data structure. Provide examples of when you would use each.', 'open-ended', NULL, NULL, 10, 2),
    ('770e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440001', 'In object-oriented programming, inheritance allows a class to inherit properties and methods from multiple parent classes in Java.', 'true-false', NULL, 'false', 3, 3),
    ('770e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440001', 'Which sorting algorithm has the best average-case time complexity?', 'mcq', '["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"]', '2', 5, 4),
    ('770e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440001', 'Write a recursive function to calculate the factorial of a number. Explain how recursion works in this context.', 'open-ended', NULL, NULL, 15, 5)
ON CONFLICT (id) DO NOTHING;

-- Insert sample questions for Lab Practical Assessment
INSERT INTO questions (id, exam_id, question_text, question_type, options, correct_answer, points, question_order) VALUES
    ('770e8400-e29b-41d4-a716-446655440006', '660e8400-e29b-41d4-a716-446655440002', 'Implement a function that finds the maximum element in an array without using built-in functions.', 'open-ended', NULL, NULL, 20, 1),
    ('770e8400-e29b-41d4-a716-446655440007', '660e8400-e29b-41d4-a716-446655440002', 'Which data structure is best for implementing a browser''s back button functionality?', 'mcq', '["Queue", "Stack", "Array", "Linked List"]', '1', 10, 2)
ON CONFLICT (id) DO NOTHING;

-- Insert sample submissions
INSERT INTO submissions (id, exam_id, student_id, submitted_at, time_taken_minutes, status, auto_graded_score, manual_graded_score, total_score, max_score, instructor_feedback, graded_at, graded_by) VALUES
    ('880e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', '2024-02-15 11:30:00+00', 115, 'graded', 13, 20, 33, 38, 'Good understanding of data structures. Recursive implementation is correct.', '2024-02-16 09:15:00+00', '550e8400-e29b-41d4-a716-446655440001'),
    ('880e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', '2024-02-15 11:45:00+00', 120, 'reviewing', 5, 0, 0, 38, NULL, NULL, NULL),
    ('880e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440004', '2024-02-20 16:30:00+00', 165, 'reviewing', 10, 0, 0, 30, NULL, NULL, NULL)
ON CONFLICT (id) DO NOTHING;

-- Insert sample answers
INSERT INTO answers (id, submission_id, question_id, answer_text, answer_value, is_correct, earned_points, instructor_feedback) VALUES
    -- Ahmed Hassan's answers (graded submission)
    ('990e8400-e29b-41d4-a716-446655440001', '880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001', NULL, 1, true, 5, NULL),
    ('990e8400-e29b-41d4-a716-446655440002', '880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440002', 'Stack follows LIFO principle while Queue follows FIFO. Stack is used for function calls, undo operations. Queue is used for task scheduling, breadth-first search.', NULL, true, 8, 'Good explanation, but could include more specific examples.'),
    ('990e8400-e29b-41d4-a716-446655440003', '880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440003', 'false', NULL, true, 3, NULL),
    ('990e8400-e29b-41d4-a716-446655440004', '880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440004', NULL, 2, true, 5, NULL),
    ('990e8400-e29b-41d4-a716-446655440005', '880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440005', 'function factorial(n) { if (n <= 1) return 1; return n * factorial(n-1); } Recursion works by breaking down the problem into smaller subproblems.', NULL, true, 12, 'Correct implementation. Explanation could be more detailed about the call stack.'),
    
    -- Fatima Al-Zahra's answers (pending review)
    ('990e8400-e29b-41d4-a716-446655440006', '880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440001', NULL, 0, false, 0, NULL),
    ('990e8400-e29b-41d4-a716-446655440007', '880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440002', 'Both are data structures used for storing elements...', NULL, NULL, 0, NULL),
    ('990e8400-e29b-41d4-a716-446655440008', '880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440003', 'true', NULL, false, 0, NULL),
    ('990e8400-e29b-41d4-a716-446655440009', '880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440004', NULL, 2, true, 5, NULL),
    ('990e8400-e29b-41d4-a716-446655440010', '880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440005', 'function factorial(n) { let result = 1; for(let i = 1; i <= n; i++) result *= i; return result; }', NULL, NULL, 0, NULL),
    
    -- Omar Khaled's answers (pending review)
    ('990e8400-e29b-41d4-a716-446655440011', '880e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440006', 'function findMax(arr) { let max = arr[0]; for(let i = 1; i < arr.length; i++) { if(arr[i] > max) max = arr[i]; } return max; }', NULL, NULL, 0, NULL),
    ('990e8400-e29b-41d4-a716-446655440012', '880e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440007', NULL, 1, true, 10, NULL)
ON CONFLICT (id) DO NOTHING;

-- Insert exam visibility for selected exams
INSERT INTO exam_visibility (exam_id, student_id) VALUES
    ('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002'),
    ('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003'),
    ('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440004')
ON CONFLICT (exam_id, student_id) DO NOTHING;
