
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: process.env.TIDB_HOST || process.env.MYSQLHOST || "localhost",
    user: process.env.TIDB_USER || process.env.MYSQLUSER || "root",
    password: process.env.TIDB_PASSWORD || process.env.MYSQLPASSWORD || "",
    database: process.env.TIDB_DATABASE || process.env.MYSQLDATABASE || "campushub",
    port: Number(process.env.TIDB_PORT || process.env.MYSQLPORT) || 4000,
    ssl: process.env.TIDB_HOST ? { minVersion: "TLSv1.2" } : undefined
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("Connected to CampusHub database!");
    }
});

module.exports = db;
