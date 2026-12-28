require("dotenv").config();

const { Pool } = require("pg");

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

// Check Database Connection
pool.connect((err, client, release) => {

    if (err) {
        return console.error("Database connection failed:", err.message);
    }

    console.log("PostgreSQL Connected Successfully!");

    release();
});

module.exports = pool;
