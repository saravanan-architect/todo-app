import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

let db: any = null;

export async function getDatabase() {
  if (!db) {
    db = await open({
      filename: './todo.db',
      driver: sqlite3.Database
    });
    
    await db.exec(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        completed BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
  return db;
}

export async function getTodos() {
  const db = await getDatabase();
  return await db.all('SELECT * FROM todos ORDER BY created_at DESC');
}

export async function createTodo(text: string) {
  const db = await getDatabase();
  const result = await db.run('INSERT INTO todos (text) VALUES (?)', [text]);
  return result.lastID;
}

export async function updateTodo(id: number, updates: { text?: string; completed?: boolean }) {
  const db = await getDatabase();
  const setClause = Object.keys(updates).map(key => `${key} = ?`).join(', ');
  const values = Object.values(updates);
  await db.run(`UPDATE todos SET ${setClause} WHERE id = ?`, [...values, id]);
}

export async function deleteTodo(id: number) {
  const db = await getDatabase();
  await db.run('DELETE FROM todos WHERE id = ?', [id]);
}
