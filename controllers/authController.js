const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { addUser, getUserByEmail } = require('../services/userService');

const SECRET_KEY = 'your_super_secret_key'; // Σε πραγματικό project μπαίνει στο .env

const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const userId = await addUser(name, email, password, role);
        res.status(201).json({ message: `Ο χρήστης δημιουργήθηκε επιτυχώς με ID ${userId}` });
    } catch (error) {
        // Έλεγχος αν το σφάλμα είναι λόγω διπλότυπου email (MariaDB Error 1062)
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Το συγκεκριμένο email χρησιμοποιείται ήδη από άλλον χρήστη.' });
        }
        
        // Για οποιοδήποτε άλλο σφάλμα
        res.status(500).json({ message: 'Σφάλμα κατά την εγγραφή', error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await getUserByEmail(email);
           if (!user) {
            return res.status(404).json({ message: 'Ο χρήστης δεν βρέθηκε' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Λάθος κωδικός πρόσβασης' });
        }

        // Δημιουργία JWT
        const token = jwt.sign(
            { id: user.user_id, role: user.role }, 
            SECRET_KEY, 
            { expiresIn: '1h' }
        );

        res.json({ message: 'Επιτυχής σύνδεση', token });
    } catch (error) {
        res.status(500).json({ message: 'Σφάλμα κατά τη σύνδεση', error });
    }
};

module.exports = { register, login };

