import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET: string = process.env.JWT_SECRET || 'dev-secret'

export function validatePassword(password: string): { ok: boolean; error?: string } {
    if (password.length < 6) {
        return { ok: false, error: 'Пароль должен быть не меньше 6 символов' }
    }
    if (!/[A-Z]/.test(password)) {
        return { ok: false, error: 'Пароль должен содержать хотя бы одну заглавную букву' }
    }
    if (!/[0-9]/.test(password)) {
        return { ok: false, error: 'Пароль должен содержать хотя бы одну цифру' }
    }
    return { ok: true }
}

export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash)
}

export function createToken(payload: object): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): any {
    try {
        return jwt.verify(token, JWT_SECRET)
    } catch {
        return null
    }
}

export async function setSession(payload: { id: number; email: string }) {
    const token = createToken(payload)
    const cookieStore = await cookies()
    cookieStore.set('session', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7
    })
}

export async function getSession() {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value
    if (!token) return null
    return verifyToken(token)
}
