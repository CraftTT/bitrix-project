import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET: string = process.env.JWT_SECRET || 'dev-secret'

export const validatePassword = (p: string): boolean =>
    /^(?=.*[A-Z])(?=.*\d).{6,}$/.test(p)

export async function hashPassword(p: string): Promise<string> {
    const salt = await bcrypt.genSalt(10)
    return bcrypt.hash(p, salt)
}

export async function verifyPassword(p: string, hash: string): Promise<boolean> {
    return bcrypt.compare(p, hash)
}

export type Session = { id: number; email: string }

export async function setSession(payload: Session): Promise<void> {
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
    const cookieStore = await cookies() // Next 15
    cookieStore.set('session', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
    })
}

export async function clearSession(): Promise<void> {
    const cookieStore = await cookies()
    cookieStore.set('session', '', { path: '/', maxAge: 0 })
}

export async function getSession(): Promise<Session | null> {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value
    if (!token) return null
    try {
        return jwt.verify(token, JWT_SECRET) as Session
    } catch {
        return null
    }
}
