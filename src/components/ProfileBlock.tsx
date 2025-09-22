import { getSession } from '@/lib/auth'
import { db } from '@/lib/db'
import { Card, CardContent, Typography, Stack } from '@mui/material'

export default async function ProfileBlock() {
    const session = await getSession()
    let user: any = null
    if (session) {
        user = db.prepare('SELECT id, email, name, phone FROM users WHERE id = ?').get(session.id)
    }

    return (
        <Card>
            <CardContent>
                <Typography variant="h6">Профиль</Typography>
                {user ? (
                    <Stack spacing={1}>
                        <Typography>Email: {user.email}</Typography>
                        <Typography>Имя: {user.name || '-'}</Typography>
                        <Typography>Телефон: {user.phone || '-'}</Typography>
                    </Stack>
                ) : (
                    <Typography color="text.secondary">Нет данных</Typography>
                )}
            </CardContent>
        </Card>
    )
}
