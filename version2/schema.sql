-- create db - like this
CREATE DATABASE scheme_sense_db;
USE scheme_sense_db;

-- table for citizen info
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    age INT,
    gender VARCHAR(20),
    state_of_residence VARCHAR(50),
    occupation VARCHAR(100),
    annual_income DECIMAL(12,2),
    education_level VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- table for government schemes
CREATE TABLE schemes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    scheme_name VARCHAR(200) NOT NULL,
    description TEXT,
    -- eligibility check
    min_age INT,
    max_age INT,
    income_limit DECIMAL(12,2),
    target_state VARCHAR(50),
    target_occupation VARCHAR(100),
    -- extra info
    benefits TEXT,
    required_documents TEXT,
    application_link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- table to save matched schemes for users
CREATE TABLE user_recommendations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    scheme_id INT,
    status VARCHAR(50) DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (scheme_id) REFERENCES schemes(id)
);

-- table for nlp chat questions
CREATE TABLE ai_chat_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    user_question TEXT,
    ai_response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
