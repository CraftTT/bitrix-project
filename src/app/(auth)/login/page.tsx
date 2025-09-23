'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
    Box, Stack, Typography, TextField, Button, Alert
} from '@mui/material'
import Link from 'next/link'

type Errors = Partial<Record<'email' | 'password' | 'common', string>>

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [busy, setBusy] = useState(false)
    const [errors, setErrors] = useState<Errors>({})

    async function submit(e: React.FormEvent) {
        e.preventDefault()
        try {
            setBusy(true)
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok) {
                setErrors({ common: data?.error || 'Ошибка входа' })
                return
            }
            router.push('/dashboard')
        } finally {
            setBusy(false)
        }
    }

    const invalid = !email || !password

    return (
        <Box sx={{ maxWidth: 420, mx: 'auto', p: 3 }}>
            <Stack spacing={3}>
                <Typography variant="h4" textAlign="center">Вход</Typography>

                {errors.common && <Alert severity="error">{errors.common}</Alert>}

                <form onSubmit={submit}>
                    <Stack spacing={2}>
                        <TextField
                            label="Email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            error={!!errors.email}
                            helperText={errors.email}
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                        />
                        <TextField
                            label="Пароль"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            error={!!errors.password}
                            helperText={errors.password}
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={busy || invalid}
                            fullWidth
                            sx={{ py: 1.5 }}
                        >
                            Войти
                        </Button>
                    </Stack>
                </form>

                <Typography color="text.secondary" textAlign="center">
                    Нет аккаунта?{' '}
                    <Link href="/register">Зарегистрироваться</Link>
                </Typography>
            </Stack>
        </Box>
    )
}
