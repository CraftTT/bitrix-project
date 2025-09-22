import { NextResponse } from 'next/server'
import { verifyPassword, setSession } from '@/lib/auth'
import { db, DbUser } from '@/lib/db'

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json()
        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email и пароль обязательны' },
                { status: 400 }
            )
        }

        const user = db
            .prepare('SELECT * FROM users WHERE email = ?')
            .get(email) as DbUser | undefined

        if (!user) {
            return NextResponse.json(
                { error: 'Пользователь не найден' },
                { status: 404 }
            )
        }

        const ok = await verifyPassword(password, user.password_hash)
        if (!ok) {
            return NextResponse.json(
                { error: 'Неверный пароль' },
                { status: 401 }
            )
        }

        await setSession({ id: user.id, email: user.email })

        return NextResponse.json({ ok: true })
    } catch (e) {
        console.error(e)
        return NextResponse.json(
            { error: 'Ошибка сервера' },
            { status: 500 }
        )
    }
}
