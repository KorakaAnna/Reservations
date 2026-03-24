const pool = require('./config/db');

(async () => {
    try {
        const [rows] = await pool.query('SELECT 1');
        console.log('✅ Σύνδεση με MariaDB επιτυχής!');
    } catch (error) {
        console.error('❌ Σφάλμα σύνδεσης:', error);
    }
})();

const express = require('express');
const userRoutes = require('./routes/userRoutes');

// Αρχικοποίηση της εφαρμογής Express
const app = express();

// Ορισμός της θύρας (port)
const PORT = process.env.PORT || 3000;

// Ενσωματωμένο middleware του Express για να καταλαβαίνει JSON δεδομένα στο body (Απαραίτητο για το Postman)
app.use(express.json());

// Σύνδεση των routes που δημιουργήσαμε
// Όλα τα endpoints του userRoutes θα είναι διαθέσιμα από το root '/'
app.use('/', userRoutes);

// Ένα απλό endpoint για να ελέγχουμε ότι ο server λειτουργεί
app.get('/', (req, res) => {
    res.send('Καλώς ήρθατε στο API Κρατήσεων!');
});

// Εκκίνηση του Server
app.listen(PORT, () => {
    console.log(`🚀 Ο Server ξεκίνησε επιτυχώς και τρέχει στο http://localhost:${PORT}`);
});
