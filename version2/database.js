const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite DB
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error connecting to SQLite DB:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // Create users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            age INTEGER,
            gender TEXT,
            state_of_residence TEXT,
            occupation TEXT,
            annual_income REAL,
            education_level TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Create schemes table
        db.run(`CREATE TABLE IF NOT EXISTS schemes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            scheme_name TEXT NOT NULL,
            description TEXT,
            min_age INTEGER,
            max_age INTEGER,
            income_limit REAL,
            target_state TEXT,
            target_occupation TEXT,
            benefits TEXT,
            required_documents TEXT,
            application_link TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Create user_recommendations table
        db.run(`CREATE TABLE IF NOT EXISTS user_recommendations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            scheme_id INTEGER,
            status TEXT DEFAULT 'pending',
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (scheme_id) REFERENCES schemes(id)
        )`);

        // Create ai_chat_logs table
        db.run(`CREATE TABLE IF NOT EXISTS ai_chat_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            user_question TEXT,
            ai_response TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )`);

        // Seed some schemes if none exist
        db.get(`SELECT COUNT(*) AS count FROM schemes`, (err, row) => {
            if (row && row.count === 0) {
                console.log('Seeding initial schemes database...');
                const schemes = [
                    {
                        name: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
                        desc: "A national mission for financial inclusion to ensure access to financial services.",
                        min_age: 10, max_age: 100, income_limit: 1000000,
                        state: "All", occupation: "All",
                        benefits: "Zero balance account, accidental insurance cover",
                        docs: "Aadhaar Card, Passport size photo", link: "https://pmjdy.gov.in"
                    },
                    {
                        name: "PM-KISAN Samman Nidhi",
                        desc: "Income support to all landholding farmer families.",
                        min_age: 18, max_age: 100, income_limit: 500000,
                        state: "All", occupation: "Farmer",
                        benefits: "Rs. 6000 per year in three equal installments",
                        docs: "Aadhaar Card, Land ownership papers, Bank Details", link: "https://pmkisan.gov.in/"
                    },
                    {
                        name: "Ayushman Bharat",
                        desc: "Health insurance scheme for economically weaker sections.",
                        min_age: 0, max_age: 100, income_limit: 250000,
                        state: "All", occupation: "All",
                        benefits: "Health cover of Rs. 5 lakhs per family per year",
                        docs: "Aadhaar Card, Ration Card", link: "https://pmjay.gov.in/"
                    }
                ];

                const stmt = db.prepare(`INSERT INTO schemes 
                    (scheme_name, description, min_age, max_age, income_limit, target_state, target_occupation, benefits, required_documents, application_link) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

                schemes.forEach(s => {
                    stmt.run(s.name, s.desc, s.min_age, s.max_age, s.income_limit, s.state, s.occupation, s.benefits, s.docs, s.link);
                });
                stmt.finalize();
            }
        });
    });
}

module.exports = db;
