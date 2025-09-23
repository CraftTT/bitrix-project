import { cookies } from 'next/headers'
import { db } from '@/lib/db'
import { Card, CardContent, Typography, Stack } from '@mui/material'
import { verifyToken } from '@/lib/auth'

export default function ProfileBlock() {
    const cookieStore = cookies() as any
    const token = cookieStore.get('session')?.value

    let email = ''
    if (token) {
        const payload = verifyToken(token) as { email?: string }
        email = payload?.email || ''
    }

    const user = email
        ? db.prepare('SELECT * FROM users WHERE email = ?').get(email) as {
            name: string
            email: string
            phone?: string
        }
        : null

    if (!user) return null

    return (
        <Card>
            <CardContent>
                <Stack spacing={1}>
                    <Typography variant="h6">{user.name}</Typography>
                    <Typography color="text.secondary">{user.email}</Typography>
                    {user.phone && (
                        <Typography color="text.secondary">{user.phone}</Typography>
                    )}
                </Stack>
            </CardContent>
        </Card>
    )
}
