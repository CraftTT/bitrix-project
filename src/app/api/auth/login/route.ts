import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db, DbUser } from '@/lib/db'
import { verifyPassword, createToken } from '@/lib/auth'

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json()

        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as DbUser | undefined
        if (!user) {
            return NextResponse.json({ error: 'Пользователь не найден' }, { status: 401 })
        }

        const valid = await verifyPassword(password, user.password_hash)
        if (!valid) {
            return NextResponse.json({ error: 'Неверный пароль' }, { status: 401 })
        }

        const token = createToken({ id: user.id, email: user.email })

        const cookieStore = await cookies()
        cookieStore.set('session', token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 60 * 60 * 24 * 7
        })

        return NextResponse.json({ ok: true })
    } catch (err) {
        return NextResponse.json({ error: 'Ошибка входа' }, { status: 500 })
    }
}
