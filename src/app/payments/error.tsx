'use client'

import { useEffect } from 'react'
import { Stack, Typography, Button, Paper } from '@mui/material'

export default function PaymentsError({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
    useEffect(() => {
        console.error('Payments error:', error)
    }, [error])

    return (
        <Paper sx={{ p: 3, m: 2 }}>
            <Stack spacing={1}>
                <Typography variant="h5">Что-то пошло не так</Typography>
                <Typography color="text.secondary">
                    Не удалось загрузить список платежей. Попробуйте обновить страницу.
                </Typography>
                <Stack direction="row" spacing={1}>
                    <Button variant="contained" onClick={() => reset()}>Повторить</Button>
                    <Button variant="outlined" onClick={() => location.reload()}>Обновить</Button>
                </Stack>
            </Stack>
        </Paper>
    )
}
