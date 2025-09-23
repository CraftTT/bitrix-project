import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value
    if (!token) return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })

    const payload = verifyToken(token) as { email?: string }
    if (!payload?.email) return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(payload.email)
    if (!user) return NextResponse.json({ error: 'Пользователь не найден' }, { status: 404 })

    return NextResponse.json(user)
}

export async function POST(req: Request) {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value
    if (!token) return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })

    const payload = verifyToken(token) as { email?: string }
    if (!payload?.email) return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })

    const { name, email, phone } = await req.json()

    db.prepare('UPDATE users SET name = ?, email = ?, phone = ? WHERE email = ?')
        .run(name, email, phone, payload.email)

    return NextResponse.json({ ok: true })
}
