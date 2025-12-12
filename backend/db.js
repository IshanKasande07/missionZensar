const mysql = require('mysql2');

const db = mysql.createPool({
    host: 'localhost',      // Your local machine
    user: 'root',           // Your MySQL username (usually 'root')
    password: 'ishan',   // REPLACE WITH YOUR MYSQL PASSWORD
    database: 'myDB'
});

console.log("Connected to local MySQL database");
module.exports = db.promise(); // Use promises for async/await