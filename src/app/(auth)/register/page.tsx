'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
    Box, Stack, Typography, TextField, Button, Alert
} from '@mui/material'
import Link from 'next/link'
import { validatePassword } from '@/lib/auth'

type Errors = Partial<Record<'name' | 'email' | 'password' | 'password2' | 'phone' | 'common', string>>

export default function RegisterPage() {
    const router = useRouter()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [phone, setPhone] = useState('')
    const [busy, setBusy] = useState(false)
    const [errors, setErrors] = useState<Errors>({})

    function validate(): boolean {
        const e: Errors = {}
        if (!name.trim()) e.name = 'Укажите имя'
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Некорректный email'
        const pwdCheck = validatePassword(password)
        if (!pwdCheck.ok) e.password = pwdCheck.error
        if (password2 !== password) e.password2 = 'Пароли должны совпадать'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    async function submit(e: React.FormEvent) {
        e.preventDefault()
        if (!validate()) return
        try {
            setBusy(true)
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, phone }),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok) {
                setErrors({ common: data?.error || 'Ошибка регистрации' })
                return
            }
            router.push('/dashboard')
        } finally {
            setBusy(false)
        }
    }

    const invalid = !!Object.keys(errors).length || !name || !email || !password || !password2

    return (
        <Box sx={{ maxWidth: 420, mx: 'auto', p: 3 }}>
            <Stack spacing={3}>
                <Typography variant="h4" textAlign="center">Регистрация</Typography>

                {errors.common && <Alert severity="error">{errors.common}</Alert>}

                <form onSubmit={submit}>
                    <Stack spacing={2}>
                        <TextField
                            label="Имя"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            error={!!errors.name}
                            helperText={errors.name}
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                        />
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
                        <TextField
                            label="Повторите пароль"
                            type="password"
                            value={password2}
                            onChange={e => setPassword2(e.target.value)}
                            error={!!errors.password2}
                            helperText={errors.password2}
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                        />
                        <TextField
                            label="Телефон"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            error={!!errors.phone}
                            helperText={errors.phone}
                            fullWidth
                            placeholder="+77081113190"
                            InputLabelProps={{ shrink: true }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={busy || invalid}
                            fullWidth
                            sx={{ py: 1.5 }}
                        >
                            Зарегистрироваться
                        </Button>
                    </Stack>
                </form>

                <Typography color="text.secondary" textAlign="center">
                    Уже есть аккаунт?{' '}
                    <Link href="/login">Войти</Link>
                </Typography>
            </Stack>
        </Box>
    )
}
