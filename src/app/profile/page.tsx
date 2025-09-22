import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { getUserById } from '@/lib/db'
import {
    Card, CardContent, TextField, Button, Stack, Avatar, Typography,
} from '@mui/material'

export default async function ProfilePage() {
    const session = await getSession()
    if (!session) redirect('/login')

    const user = getUserById(session.id)
    if (!user) redirect('/login')

    return (
        <>
            <Typography variant="h4" sx={{ mb: 2 }}>Профиль</Typography>
            <Card variant="outlined">
                <CardContent>
                    <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 2 }}>
                        <Avatar sx={{ width: 96, height: 96 }} />
                        <Typography variant="h6">{user.name || 'Без имени'}</Typography>
                    </Stack>

                    <Stack spacing={2}>
                        <TextField label="Имя" defaultValue={user.name ?? ''} disabled />
                        <TextField label="Email" defaultValue={user.email} disabled />
                        <TextField label="Телефон" defaultValue={user.phone ?? ''} disabled />
                        <TextField label="Адрес" defaultValue={user.address ?? ''} disabled />
                        <Button variant="contained" disabled>Редактировать</Button>
                    </Stack>
                </CardContent>
            </Card>
        </>
    )
}
