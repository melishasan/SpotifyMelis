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
          id INT AUTO_INCREMENT PRIMARY KEY,
          spotify_id VARCHAR(100) UNIQUE,
          title VARCHAR(255),
          artist VARCHAR(255),
          album VARCHAR(255),
          genre VARCHAR(100),
          image_url TEXT,
          spotify_url TEXT,
          preview_url TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `);

    console.log("Songs table created.");

    await connection.end();
}

migrate().catch(err => {
    console.error(err);
    process.exit(1);
});