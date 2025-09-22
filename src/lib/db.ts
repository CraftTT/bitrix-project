import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const dbPath = path.join(process.cwd(), 'var', 'app.sqlite')
fs.mkdirSync(path.dirname(dbPath), { recursive: true })

export const db = new Database(dbPath)
db.pragma('journal_mode = WAL')

db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT,
    phone TEXT,
    address TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  )
`).run()

export type DbUser = {
    id: number
    email: string
    password_hash: string
    name: string | null
    phone: string | null
    address: string | null
    created_at: string
}

export function getUserByEmail(email: string): DbUser | undefined {
    return db
        .prepare('SELECT * FROM users WHERE email = ?')
        .get(email) as DbUser | undefined
}

export function getUserById(id: number): DbUser | undefined {
    return db
        .prepare('SELECT * FROM users WHERE id = ?')
        .get(id) as DbUser | undefined
}
