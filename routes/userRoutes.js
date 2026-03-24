const express = require('express');
const { register, login } = require('../controllers/authController');
const { getAllUsers } = require('../services/userService');
const { authenticateToken, authorizeRole } = require('../middlewares/authMiddleware');

const router = express.Router();

// Public Endpoints
router.post('/auth/register', register);
router.post('/auth/login', login);

// Protected Endpoint (Μόνο για Admin)
router.get('/users', authenticateToken, authorizeRole(['admin']), async (req, res) => {
    const users = await getAllUsers();
    res.json(users);
});

module.exports = router;
