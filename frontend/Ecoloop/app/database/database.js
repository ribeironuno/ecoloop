import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const database_name = "AppDatabase.db";
const database_version = "1.0";
const database_displayname = "SQLite React Native Database";
const database_size = 200000;

// Open and setup the database
export const getDatabaseConnection = async () => {
    const db = await SQLite.openDatabase(
        database_name,
        database_version,
        database_displayname,
        database_size
    );

    await db.executeSql(
        `CREATE TABLE IF NOT EXISTS users
         (
             id        INTEGER PRIMARY KEY,
             token     TEXT,
             user_id   TEXT,
             avatar_id TEXT
         );`
    );

    return db;
};

// Save user data
export const saveUserDataToDatabase = async (token, user_id, avatar_id, avatar_64) => {
    try {
        const db = await getDatabaseConnection();
        await db.executeSql(
            `INSERT OR
             REPLACE
             INTO users (id, token, user_id, avatar_id, avatar_64)
             VALUES (1, ?, ?, ?, ?);`,
            [token, user_id, avatar_id, avatar_64]
        );
    } catch (error) {
        console.error("Error saving user data to database:", error);
    }
};

// Retrieve a specific field from user data
export const getUserDataFromDatabase = async (field) => {
    try {
        const db = await getDatabaseConnection();
        const result = await db.executeSql(`SELECT ${field}
                                            FROM users
                                            WHERE id = 1;`);
        if (result[0]?.rows?.length > 0) {
            const value = result[0].rows.item(0)[field];
            return value;
        } else {
            console.warn(`${field} not found in the database.`);
        }
    } catch (error) {
        console.error(`Error retrieving ${field} from database:`, error);
    }
    return null;
};

export const saveTokenToDatabase = async (token) => {
    const user_id = await getUserDataFromDatabase("user_id");
    const avatar_id = await getUserDataFromDatabase("avatar_id");
    const avatar_64 = await getUserDataFromDatabase("avatar_64");
    await saveUserDataToDatabase(token, user_id, avatar_id, avatar_64);
};

export const saveUserIdToDatabase = async (user_id) => {
    const token = await getUserDataFromDatabase("token");
    const avatar_id = await getUserDataFromDatabase("avatar_id");
    const avatar_64 = await getUserDataFromDatabase("avatar_64");
    await saveUserDataToDatabase(token, user_id, avatar_id, avatar_64);
};

export const saveAvatarIdToDatabase = async (avatar_id) => {
    const token = await getUserDataFromDatabase("token");
    const user_id = await getUserDataFromDatabase("user_id");
    const avatar_64 = await getUserDataFromDatabase("avatar_64");
    await saveUserDataToDatabase(token, user_id, avatar_id, avatar_64);
};

export const saveAvatarBase64 = async (avatar_64) => {
    const token = await getUserDataFromDatabase("token");
    const user_id = await getUserDataFromDatabase("user_id");
    const avatar_id = await getUserDataFromDatabase("avatar_id");
    await saveUserDataToDatabase(token, user_id, avatar_id, avatar_64);
};

export const getTokenFromDatabase = async () => {
    return await getUserDataFromDatabase("token");
};

export const getUserIdFromDatabase = async () => {
    return await getUserDataFromDatabase("user_id");
};

export const getAvatarIdFromDatabase = async () => {
    return await getUserDataFromDatabase("avatar_id");
};

export const getAvatar64FromDatabase = async () => {
    return await getUserDataFromDatabase("avatar_64");
};
