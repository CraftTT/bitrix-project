import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'dev-secret');
const PUBLIC_PREFIXES = ['/login', '/register', '/api/auth'];

async function hasSession(req: NextRequest) {
    const token = req.cookies.get('session')?.value;
    if (!token) return false;
    try {
        await jwtVerify(token, SECRET);
        return true;
    } catch {
        return false;
    }
}

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const isPublic = PUBLIC_PREFIXES.some(p => pathname.startsWith(p));
    const loggedIn = await hasSession(req);

    // приватные маршруты без сессии -> /login
    if (!isPublic && !loggedIn) {
        const url = req.nextUrl.clone();
        url.pathname = '/login';
        return NextResponse.redirect(url);
    }

    // залогинен и пытается на /login|/register -> /dashboard
    if (loggedIn && (pathname === '/login' || pathname === '/register')) {
        const url = req.nextUrl.clone();
        url.pathname = '/dashboard';
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
