-- ============================================================================
-- Portfolio & Curriculum Vitae Database Schema + Seed Data
-- Owner: Johnlloyd P. Donque
-- Compatible with: MySQL 8.0+ / MariaDB (XAMPP / phpMyAdmin / MySQL Workbench)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS johnlloyd_portfolio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE johnlloyd_portfolio_db;

-- Drop existing tables in dependency order for clean re-imports
DROP TABLE IF EXISTS contact_messages;
DROP TABLE IF EXISTS trainings_seminars;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS achievements;
DROP TABLE IF EXISTS education;
DROP TABLE IF EXISTS profile;

-- ----------------------------------------------------------------------------
-- 1. Profile Table (Personal & Contact Information)
-- ----------------------------------------------------------------------------
CREATE TABLE profile (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  short_name VARCHAR(80) NOT NULL,
  monogram VARCHAR(10) NOT NULL,
  role_title VARCHAR(150) NOT NULL,
  tagline VARCHAR(200) NOT NULL,
  summary TEXT NOT NULL,
  age TINYINT UNSIGNED NOT NULL,
  birth_date DATE NOT NULL,
  gender VARCHAR(20) NOT NULL,
  civil_status VARCHAR(30) NOT NULL,
  nationality VARCHAR(50) NOT NULL,
  religion VARCHAR(50) NOT NULL,
  address VARCHAR(255) NOT NULL,
  birth_place VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  photo_url VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 2. Education Table
-- ----------------------------------------------------------------------------
CREATE TABLE education (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  slug VARCHAR(50) NOT NULL UNIQUE,
  degree VARCHAR(180) NOT NULL,
  institution VARCHAR(180) NOT NULL,
  location VARCHAR(180) NOT NULL,
  period VARCHAR(60) NOT NULL,
  status VARCHAR(80) NULL,
  highlight VARCHAR(255) NULL,
  sort_order TINYINT UNSIGNED NOT NULL DEFAULT 1,
  CONSTRAINT fk_education_profile
    FOREIGN KEY (profile_id) REFERENCES profile(id) ON DELETE CASCADE
);

-- ----------------------------------------------------------------------------
-- 3. Achievements Table (Dean's Lister Honors)
-- ----------------------------------------------------------------------------
CREATE TABLE achievements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  title VARCHAR(120) NOT NULL,
  institution VARCHAR(180) NOT NULL,
  term VARCHAR(120) NOT NULL,
  academic_year VARCHAR(50) NOT NULL,
  sort_order TINYINT UNSIGNED NOT NULL DEFAULT 1,
  CONSTRAINT fk_achievements_profile
    FOREIGN KEY (profile_id) REFERENCES profile(id) ON DELETE CASCADE
);

-- ----------------------------------------------------------------------------
-- 4. Skills Table (Technical & Personal Skills)
-- ----------------------------------------------------------------------------
CREATE TABLE skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  skill_group ENUM('technical', 'personal') NOT NULL,
  group_label VARCHAR(80) NOT NULL,
  group_subtitle VARCHAR(180) NOT NULL,
  name VARCHAR(150) NOT NULL,
  detail TEXT NOT NULL,
  sort_order TINYINT UNSIGNED NOT NULL DEFAULT 1,
  CONSTRAINT fk_skills_profile
    FOREIGN KEY (profile_id) REFERENCES profile(id) ON DELETE CASCADE
);

-- ----------------------------------------------------------------------------
-- 5. Conferences, Trainings & Seminars Table
-- ----------------------------------------------------------------------------
CREATE TABLE trainings_seminars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  organizer VARCHAR(180) NOT NULL,
  mode VARCHAR(100) NOT NULL,
  event_date DATE NOT NULL,
  description TEXT NOT NULL,
  category ENUM(
    'Tech & Robotics',
    'Cybersecurity & Networking',
    'Leadership & Business'
  ) NOT NULL,
  badge VARCHAR(100) NULL,
  CONSTRAINT fk_trainings_profile
    FOREIGN KEY (profile_id) REFERENCES profile(id) ON DELETE CASCADE
);

-- ----------------------------------------------------------------------------
-- 6. Contact Messages Table (From Portfolio Inquiry Form)
-- ----------------------------------------------------------------------------
CREATE TABLE contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  sender_name VARCHAR(120) NOT NULL,
  sender_email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('unread', 'read', 'replied') NOT NULL DEFAULT 'unread',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_contact_profile
    FOREIGN KEY (profile_id) REFERENCES profile(id) ON DELETE CASCADE
);

-- ============================================================================
-- SEED DATA (From Johnlloyd P. Donque's Curriculum Vitae)
-- ============================================================================

INSERT INTO profile (
  id, full_name, short_name, monogram, role_title, tagline, summary,
  age, birth_date, gender, civil_status, nationality, religion,
  address, birth_place, phone, email, photo_url
) VALUES (
  1,
  'Johnlloyd P. Donque',
  'Johnlloyd Donque',
  'JD.',
  'BS Information Technology (4th Year)',
  'Aspiring IT Professional, Web Developer & Consistent Dean''s Lister',
  'A dedicated fourth-year Bachelor of Science in Information Technology student at Northern Bukidnon State College. Grounded in computer troubleshooting, networking fundamentals, web development, robotics, and cybersecurity awareness—driven by continuous learning and collaborative problem-solving.',
  21,
  '2005-04-10',
  'Male',
  'Single',
  'Filipino',
  'Catholic',
  'Purok 5, Poblacion, Sumilao, Bukidnon',
  'Poblacion, Sumilao, Bukidnon',
  '09362442982',
  '20231298@nbsc.edu.ph',
  '/profile.png'
);

INSERT INTO education (profile_id, slug, degree, institution, location, period, status, highlight, sort_order) VALUES
  (1, 'nbsc', 'Bachelor of Science in Information Technology', 'Northern Bukidnon State College', 'Manolo Fortich, Bukidnon', '2023 – Present', 'Fourth Year · Active', 'Consistent Dean''s Lister across multiple academic semesters.', 1),
  (1, 'snhs', 'Secondary Education', 'Sumilao National High School', 'Poblacion, Sumilao, Bukidnon', '2017 – 2023', NULL, NULL, 2),
  (1, 'ses', 'Primary Education', 'Sumilao Elementary School', 'Poblacion, Sumilao, Bukidnon', '2011 – 2017', NULL, NULL, 3);

INSERT INTO achievements (profile_id, title, institution, term, academic_year, sort_order) VALUES
  (1, 'Dean''s Lister', 'Northern Bukidnon State College', 'First Year — 1st & 2nd Semester', 'A.Y. 2023–2024', 1),
  (1, 'Dean''s Lister', 'Northern Bukidnon State College', 'Second Year — 2nd Semester', 'A.Y. 2024–2025', 2),
  (1, 'Dean''s Lister', 'Northern Bukidnon State College', 'Third Year — 1st Semester', 'A.Y. 2025–2026', 3);

INSERT INTO skills (profile_id, skill_group, group_label, group_subtitle, name, detail, sort_order) VALUES
  -- Technical Skills
  (1, 'technical', 'Technical Skills', 'Foundational systems, web, networking & productivity tools', 'Web Development (HTML & CSS)', 'Structuring semantic pages and crafting clean, responsive layouts.', 1),
  (1, 'technical', 'Technical Skills', 'Foundational systems, web, networking & productivity tools', 'Computer Troubleshooting & Software Installation', 'Diagnosing basic hardware/OS issues and configuring software environments.', 2),
  (1, 'technical', 'Technical Skills', 'Foundational systems, web, networking & productivity tools', 'Networking Concepts', 'Foundational understanding of packets, connectivity, and network flow.', 3),
  (1, 'technical', 'Technical Skills', 'Foundational systems, web, networking & productivity tools', 'Programming Fundamentals', 'Applying core logic, problem decomposition, and structured coding.', 4),
  (1, 'technical', 'Technical Skills', 'Foundational systems, web, networking & productivity tools', 'Cybersecurity Awareness & Safe Practices', 'Practicing secure digital habits and recognizing common online threats.', 5),
  (1, 'technical', 'Technical Skills', 'Foundational systems, web, networking & productivity tools', 'Microsoft Office & Google Workspace', 'Proficient in Word, Excel, PowerPoint, Google Workspace, and Google Meet.', 6),
  -- Personal Skills
  (1, 'personal', 'Personal Skills', 'Work ethic, collaboration & continuous growth', 'Teamwork & Collaboration', 'Working constructively with peers across academic and technical activities.', 1),
  (1, 'personal', 'Personal Skills', 'Work ethic, collaboration & continuous growth', 'Communication', 'Expressing ideas clearly and listening actively in team settings.', 2),
  (1, 'personal', 'Personal Skills', 'Work ethic, collaboration & continuous growth', 'Problem-Solving', 'Approaching technical and everyday challenges methodically.', 3),
  (1, 'personal', 'Personal Skills', 'Work ethic, collaboration & continuous growth', 'Time Management', 'Balancing coursework, seminars, and academic excellence consistently.', 4),
  (1, 'personal', 'Personal Skills', 'Work ethic, collaboration & continuous growth', 'Adaptability & Willingness to Learn', 'Eager to pick up new technologies, tools, and evolving best practices.', 5);

INSERT INTO trainings_seminars (profile_id, slug, title, organizer, mode, event_date, description, category, badge) VALUES
  (1, 'budgeting-2026', 'Business Budgeting for Small Business Owners', 'MindLuster', 'Online', '2026-12-04', 'Completed a focused one-hour course on financial planning and budgeting fundamentals, earning a Certificate of Achievement.', 'Leadership & Business', 'Certificate of Achievement'),
  (1, 'cybersecurity-2026', 'Cybersecurity Essential: Protecting the Digital World', 'Ethel Programming Computer Programming Services', 'via Google Meet', '2026-09-27', 'Participated in a one-hour online webinar covering core cybersecurity principles, digital hygiene, and threat awareness.', 'Cybersecurity & Networking', NULL),
  (1, 'devcon-robotics-2026', 'CAMPUS DEVCON NBSC: Robotics (Micro:bit & Botbuild)', 'Northern Bukidnon State College', 'On-Campus Activity', '2026-09-25', 'Hands-on robotics workshop utilizing Micro:bit hardware and bot-building fundamentals.', 'Tech & Robotics', 'Hands-on Robotics'),
  (1, 'frameflow-2026', 'FrameFlow: BUKCODENON 2: Tech Arena', 'Northern Bukidnon State College', 'Inter-Campus Technology Competition', '2026-09-24', 'Attended and engaged in an inter-campus technology competition event bringing together student builders and innovators.', 'Tech & Robotics', 'Tech Competition'),
  (1, 'leading-change-2026', 'Leading Through Change: Adapt. Inspire. Transform.', 'MV Consultancy', 'via Google Meet', '2026-09-22', 'Participated in a one-hour webinar focused on leadership mindset, adaptability, and navigating change effectively.', 'Leadership & Business', NULL),
  (1, 'packets-predictions-2026', 'From Packets to Predictions: Networking and Data Analytics', 'Ethel Programming Computer Programming Services', 'via Google Meet', '2026-09-14', 'Participated in a one-hour online webinar bridging network traffic concepts and data analytics insights.', 'Cybersecurity & Networking', NULL);

-- Sample Contact Inquiry
INSERT INTO contact_messages (profile_id, sender_name, sender_email, message, status) VALUES
  (1, 'HR Recruiter', 'hr@example.com', 'Hello Johnlloyd, we saw your portfolio and would love to discuss an IT internship opportunity.', 'unread');
