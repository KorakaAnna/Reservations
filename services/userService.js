const pool = require('../config/db');
const bcrypt = require('bcryptjs');

// Προσθήκη νέου χρήστη με hashed password και ρόλο
const addUser = async (name, email, password, role = 'user') => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, role]
    );
    return result.insertId;
};

// Αναζήτηση χρήστη με βάση το email (χρησιμεύει στο login)
const getUserByEmail = async (email) => {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
};
// Επιστροφή όλων των χρηστών (από την αρχική άσκηση)
const getAllUsers = async () => {
    const [rows] = await pool.query('SELECT user_id, name, email, role FROM users');
    return rows;
};

module.exports = { addUser, getUserByEmail, getAllUsers };
