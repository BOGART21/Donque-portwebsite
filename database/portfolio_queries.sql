-- ============================================================================
-- Complete SQL Queries for johnlloyd_portfolio_db (SELECT, INSERT, UPDATE, DELETE)
-- ============================================================================

USE johnlloyd_portfolio_db;

-- ============================================================================
-- 1. SELECT QUERIES (Read & Filter Portfolio Data)
-- ============================================================================

-- 1.1 Get complete personal profile
SELECT
  id, full_name, role_title, tagline, summary,
  age, birth_date, gender, civil_status, nationality, religion,
  address, birth_place, phone, email, photo_url
FROM profile
WHERE id = 1;

-- 1.2 Get educational background ordered from latest to earliest
SELECT degree, institution, location, period, status, highlight
FROM education
WHERE profile_id = 1
ORDER BY sort_order ASC;

-- 1.3 Get Dean's Lister achievements
SELECT title, institution, term, academic_year
FROM achievements
WHERE profile_id = 1
ORDER BY sort_order ASC;

-- 1.4 Get all Technical Skills only
SELECT name, detail
FROM skills
WHERE profile_id = 1 AND skill_group = 'technical'
ORDER BY sort_order ASC;

-- 1.5 Get all Personal Skills only
SELECT name, detail
FROM skills
WHERE profile_id = 1 AND skill_group = 'personal'
ORDER BY sort_order ASC;

-- 1.6 Get all Seminars / Trainings ordered by newest date
SELECT title, organizer, mode, DATE_FORMAT(event_date, '%M %e, %Y') AS formatted_date, category, badge, description
FROM trainings_seminars
WHERE profile_id = 1
ORDER BY event_date DESC;

-- 1.7 Filter Seminars by specific category
SELECT title, organizer, mode, event_date, badge
FROM trainings_seminars
WHERE profile_id = 1 AND category = 'Tech & Robotics'
ORDER BY event_date DESC;

-- 1.8 Search Seminars by keyword (e.g., 'Cybersecurity' or 'NBSC')
SELECT title, organizer, event_date, category
FROM trainings_seminars
WHERE title LIKE '%Cybersecurity%' OR organizer LIKE '%Northern Bukidnon%';

-- 1.9 Count Seminars per category + Skills per group (Analytics / Summary)
SELECT category, COUNT(*) AS total_attended
FROM trainings_seminars
WHERE profile_id = 1
GROUP BY category;

SELECT skill_group, COUNT(*) AS total_skills
FROM skills
WHERE profile_id = 1
GROUP BY skill_group;

-- 1.10 Full CV Summary JOIN Query (Profile + Counts of Education, Honors, Skills, Seminars)
SELECT
  p.full_name,
  p.role_title,
  p.email,
  p.phone,
  (SELECT COUNT(*) FROM education e WHERE e.profile_id = p.id) AS total_education,
  (SELECT COUNT(*) FROM achievements a WHERE a.profile_id = p.id) AS deans_lister_entries,
  (SELECT COUNT(*) FROM skills s WHERE s.profile_id = p.id) AS total_skills,
  (SELECT COUNT(*) FROM trainings_seminars t WHERE t.profile_id = p.id) AS total_seminars,
  (SELECT COUNT(*) FROM contact_messages c WHERE c.profile_id = p.id AND c.status = 'unread') AS unread_messages
FROM profile p
WHERE p.id = 1;

-- 1.11 View all unread contact form messages
SELECT id, sender_name, sender_email, message, status, created_at
FROM contact_messages
WHERE profile_id = 1 AND status = 'unread'
ORDER BY created_at DESC;

-- ============================================================================
-- 2. INSERT QUERIES (Create New Records)
-- ============================================================================

-- 2.1 Insert a new message submitted from the Contact Form
INSERT INTO contact_messages (profile_id, sender_name, sender_email, message)
VALUES (1, 'Maria Santos', 'maria.santos@example.com', 'Interested in collaborating on a web project.');

-- 2.2 Insert a new Seminar / Training attended
INSERT INTO trainings_seminars (profile_id, slug, title, organizer, mode, event_date, description, category, badge)
VALUES (
  1,
  'react-basics-2026',
  'Modern Web UI & React Fundamentals',
  'Northern Bukidnon State College',
  'On-Campus Workshop',
  '2026-12-20',
  'Hands-on workshop building responsive React web interfaces.',
  'Tech & Robotics',
  'Workshop Participant'
);

-- 2.3 Insert a new Skill
INSERT INTO skills (profile_id, skill_group, group_label, group_subtitle, name, detail, sort_order)
VALUES (
  1,
  'technical',
  'Technical Skills',
  'Foundational systems, web, networking & productivity tools',
  'SQL & Database Management',
  'Designing normalized relational tables and writing CRUD queries.',
  7
);

-- 2.4 Insert a new Dean's Lister achievement
INSERT INTO achievements (profile_id, title, institution, term, academic_year, sort_order)
VALUES (1, 'Dean''s Lister', 'Northern Bukidnon State College', 'Fourth Year — 1st Semester', 'A.Y. 2026–2027', 4);

-- ============================================================================
-- 3. UPDATE QUERIES (Modify Existing Records)
-- ============================================================================

-- 3.1 Mark a contact message as 'read' or 'replied'
UPDATE contact_messages
SET status = 'replied'
WHERE id = 1;

-- 3.2 Update profile contact number or role title
UPDATE profile
SET role_title = 'BS Information Technology (4th Year · Graduating)'
WHERE id = 1;

-- 3.3 Update a skill description
UPDATE skills
SET detail = 'Building responsive layouts with HTML, CSS, and React.'
WHERE profile_id = 1 AND name = 'Web Development (HTML & CSS)';

-- ============================================================================
-- 4. DELETE QUERIES (Remove Records Safely)
-- ============================================================================

-- 4.1 Delete a specific contact message by ID
DELETE FROM contact_messages
WHERE id = 1;

-- 4.2 Delete a specific seminar by slug
DELETE FROM trainings_seminars
WHERE slug = 'react-basics-2026';

-- 4.3 Delete a specific skill by name
DELETE FROM skills
WHERE profile_id = 1 AND name = 'SQL & Database Management';
