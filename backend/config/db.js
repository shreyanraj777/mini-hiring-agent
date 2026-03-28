const mysql = require("mysql2");

// 🔥 CREATE CONNECTION
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "=#E*8$n8C", // your password
    database: "mcchonchie_db"
});

// 🔥 CONNECT
db.connect((err) => {
    if (err) {
        console.error("DB connection error:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// 🔥 IMPORTANT: PROMISE VERSION
module.exports = db.promise();