import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST() {
    try {
        const cookieStore = await cookies()
        cookieStore.set('session', '', {
            path: '/',
            maxAge: 0,
        })

        return NextResponse.json({ ok: true })
    } catch (err) {
        return NextResponse.json({ error: 'Ошибка выхода' }, { status: 500 })
    }
}
