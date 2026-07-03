require("dotenv").config();

const mysql = require("mysql2/promise");

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    await connection.execute(`
        CREATE TABLE IF NOT EXISTS songs (
            id INT AUTO_INCREMENT PRIMARY KEY
        )
    `);

    console.log("Songs table created.");

    await connection.end();
}

migrate().catch(err => {
    console.error(err);
    process.exit(1);
});