const jwt = require('jsonwebtoken');
const SECRET_KEY = 'your_super_secret_key';

// Επαλήθευση του JWT Token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Μορφή: Bearer <token>

    if (!token) return res.status(403).json({ message: 'Δεν δόθηκε token. Απαγορεύεται η πρόσβαση.' });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(401).json({ message: 'Μη έγκυρο token.' });
req.user = user; // Αποθήκευση στοιχείων χρήστη στο request
        next();
    });
};

// RBAC Middleware για έλεγχο ρόλου
const authorizeRole = (rolesArray) => {
    return (req, res, next) => {
        if (!rolesArray.includes(req.user.role)) {
            return res.status(403).json({ message: 'Δεν έχετε τα κατάλληλα δικαιώματα.' });
        }
        next();
    };
};

module.exports = { authenticateToken, authorizeRole };
