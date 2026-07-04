require("dotenv").config();

const mysql = require("mysql2/promise");

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

    await connection.execute(`
        ALTER TABLE songs
        ADD COLUMN spotify_id VARCHAR(100) UNIQUE,
        ADD COLUMN title VARCHAR(255),
        ADD COLUMN artist VARCHAR(255),
        ADD COLUMN album VARCHAR(255),
        ADD COLUMN genre VARCHAR(100),
        ADD COLUMN image_url TEXT,
        ADD COLUMN spotify_url TEXT,
        ADD COLUMN preview_url TEXT,
        ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
    `);

    console.log("Songs table updated.");

    await connection.end();
}

migrate().catch(console.error);