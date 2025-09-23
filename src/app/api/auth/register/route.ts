import { NextResponse } from 'next/server'
import { hashPassword, validatePassword, setSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { B24 } from '@/lib/b24'

export async function POST(req: Request) {
    try {
        const { email, password, name, phone } = await req.json()

        if (!email || !password) {
            return NextResponse.json({ error: 'Email и пароль обязательны' }, { status: 400 })
        }

        const valid = validatePassword(password)
        if (!valid.ok) {
            return NextResponse.json({ error: valid.error }, { status: 400 })
        }

        const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
        if (existing) {
            return NextResponse.json({ error: 'Пользователь уже существует' }, { status: 400 })
        }

        const password_hash = await hashPassword(password)

        const result = db
            .prepare('INSERT INTO users (email, password_hash, name, phone) VALUES (?, ?, ?, ?)')
            .run(email, password_hash, name ?? null, phone ?? null)

        await B24.createContact({
            NAME: name,
            PHONE: phone ? [{ VALUE: phone, TYPE_ID: 'WORK' }] : undefined,
            EMAIL: email ? [{ VALUE: email, TYPE_ID: 'WORK' }] : undefined,
        })

        await setSession({ id: Number(result.lastInsertRowid), email })

        return NextResponse.json({ ok: true })
    } catch (e) {
        console.error(e)
        return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 })
    }
}
