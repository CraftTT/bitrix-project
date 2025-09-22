'use client'

import { useState } from 'react'
import { TextField, Button, Box, Typography, Alert } from '@mui/material'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault()
        setError('')
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        })
        if (res.ok) {
            router.push('/dashboard')
        } else {
            const data = await res.json()
            setError(data.error || 'Ошибка входа')
        }
    }

    return (
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 10 }}>
            <Typography variant="h4" gutterBottom>Вход</Typography>
            <form onSubmit={handleLogin}>
                <TextField
                    fullWidth
                    label="Email"
                    margin="normal"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <TextField
                    fullWidth
                    type="password"
                    label="Пароль"
                    margin="normal"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
                <Button
                    fullWidth
                    variant="contained"
                    type="submit"
                    sx={{ mt: 3 }}
                >
                    Войти
                </Button>
            </form>
            <Typography sx={{ mt: 2 }}>
                Нет аккаунта?{' '}
                <Button variant="text" onClick={() => router.push('/register')}>
                    Зарегистрируйтесь
                </Button>
            </Typography>
        </Box>
    )
}
