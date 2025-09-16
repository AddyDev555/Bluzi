// lib/db.js
import * as SQLite from 'expo-sqlite';

let dbPromise = null;

export function getDatabase() {
    if (!dbPromise) {
        dbPromise = SQLite.openDatabaseAsync('bluzi.db');
    }
    return dbPromise;
}

export async function initDB() {
    const db = await getDatabase();
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        chatId TEXT,
        sender TEXT,
        message TEXT,
        timestamp TEXT
    );
`);
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE,
            password TEXT
        );
    `);
}

export async function registerUser(name, password) {
    const db = await getDatabase();
    await db.runAsync(
        `INSERT INTO users (name, password) VALUES (?, ?)`,
        [name, password]
    );
}

export async function getUserByName(name) {
    const db = await getDatabase();
    const user = await db.getAllAsync(
        `SELECT * FROM users WHERE name = ?`,
        [name.trim()]
    );
    return user || null;
}

export async function addMessage(chatId, sender, message) {
    const db = await getDatabase();
    await db.runAsync(
        `INSERT INTO messages (chatId, sender, message, timestamp) VALUES (?, ?, ?, ?)`,
        [chatId, sender, message, new Date().toISOString()]
    );
}

export async function getMessages(chatId) {
    const db = await getDatabase();
    const rows = await db.getAllAsync(
        `SELECT * FROM messages WHERE chatId = ? ORDER BY timestamp ASC`,
        [chatId]
    );
    return rows;
}
