import mysql from 'mysql2/promise';
import 'dotenv/config';

export const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
        enableKeepAlive: true,
});

// Test de connexion
pool.getConnection()
    .then((conn) => {
        console.log("Connexion à la BDD réussie !");
        conn.release();
    })
    .catch((err) => {
        console.error(" Erreur de connexion :", err.message);
    });