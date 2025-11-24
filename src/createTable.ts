import { pool } from "./config/db.js"

export const createTable = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS  weather_db (
            id INT AUTO_INCREMENT PRIMARY KEY,
            city VARCHAR(100),
            temperature FLOAT,
            min_temp FLOAT,
            max_temp FLOAT,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
        
        console.log("table created");
        process.exit(0);
    } catch (error) {
        console.log("error in table creation", error) 
        process.exit(1);
    }
}

// createTable()