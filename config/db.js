const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'reservations_db'
}).promise();

module.exports = pool;
 //