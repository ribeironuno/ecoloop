import SQLite from 'react-native-sqlite-storage';

// Enable promise-based API
SQLite.enablePromise(true);

const database_name = "AppDatabase.db";
const database_version = "1.0";
const database_displayname = "SQLite React Native Database";
const database_size = 200000;

// Open and setup database
export const getDatabaseConnection = async () => {
    const db = await SQLite.openDatabase(
        database_name,
        database_version,
        database_displayname,
        database_size
    );

    // Ensure tables are created
    await db.executeSql(
        `CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            token TEXT,
            user_id TEXT
        );`
    );

    return db;
};

// Save token and user_id together
export const saveCredentialsToDatabase = async (token, user_id) => {
    try {
        const db = await getDatabaseConnection();
        await db.executeSql(
            `REPLACE INTO users (id, token, user_id) VALUES (1, ?, ?);`,
            [token, user_id]
        );
    } catch (error) {
        console.error("Error saving credentials to database:", error);
    }
};

// Retrieve token from database
export const getTokenFromDatabase = async () => {
    try {
        const db = await getDatabaseConnection();
        const result = await db.executeSql(`SELECT token FROM users LIMIT 1;`);
        if (result[0]?.rows?.length > 0) {
            return result[0].rows.item(0).token;
        }
    } catch (error) {
        console.error("Error retrieving token from database:", error);
    }
    return null;
};

// Retrieve user_id from database
export const getUserIdFromDatabase = async () => {
    try {
        const db = await getDatabaseConnection();
        const result = await db.executeSql(`SELECT user_id FROM users LIMIT 1;`);
        if (result[0]?.rows?.length > 0) {
            return result[0].rows.item(0).user_id;
        }
    } catch (error) {
        console.error("Error retrieving user ID from database:", error);
    }
    return null;
};
