'use client'

import { useState } from 'react'
import { TextField, Button, Box, Typography, Alert } from '@mui/material'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phone, setPhone] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault()
        setError('')
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, phone }),
        })
        if (res.ok) {
            router.push('/dashboard')
        } else {
            const data = await res.json()
            setError(data.error || 'Ошибка регистрации')
        }
    }

    return (
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 10 }}>
            <Typography variant="h4" gutterBottom>Регистрация</Typography>
            <form onSubmit={handleRegister}>
                <TextField
                    fullWidth
                    label="Имя"
                    margin="normal"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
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
                <TextField
                    fullWidth
                    label="Телефон"
                    margin="normal"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                />
                {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
                <Button
                    fullWidth
                    variant="contained"
                    type="submit"
                    sx={{ mt: 3 }}
                >
                    Зарегистрироваться
                </Button>
            </form>
            <Typography sx={{ mt: 2 }}>
                Уже есть аккаунт?{' '}
                <Button variant="text" onClick={() => router.push('/login')}>
                    Войти
                </Button>
            </Typography>
        </Box>
    )
}
