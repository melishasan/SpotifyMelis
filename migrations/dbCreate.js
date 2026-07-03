require("dotenv").config();

const mysql = require("mysql2/promise");

async function createDatabase() {
    let connection;

    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        await connection.execute(
            `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``
        );

        console.log(`Database "${process.env.DB_NAME}" is ready.`);
    } catch (err) {
        console.error("Failed to create database:");
        console.error(err);
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

createDatabase();