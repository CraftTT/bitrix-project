'use client'

import { useEffect, useState } from 'react'
import {
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Stack,
    Alert,
} from '@mui/material'

type User = {
    id: number
    name: string
    email: string
    phone?: string
}

export default function ProfilePage() {
    const [user, setUser] = useState<User | null>(null)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState<{ phone?: string }>({})


    useEffect(() => {
        ;(async () => {
            try {
                const res = await fetch('/api/profile')
                const data = await res.json()
                if (res.ok) {
                    setUser(data)
                    setName(data.name || '')
                    setEmail(data.email || '')
                    setPhone(data.phone || '')
                }
            } catch {
                setError('Не удалось загрузить профиль')
            }
        })()
    }, [])

    function validatePhone(p: string): boolean {
        const digits = p.replace(/\D/g, '')

        return digits.length === 11 && digits.startsWith('7')
    }

    async function handleSave() {
        setError('')
        setSuccess('')
        if (!name.trim()) {
            setError('Имя не может быть пустым')
            return
        }
        if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            setError('Некорректный email')
            return
        }
        if (phone && !validatePhone(phone)) {
            setError('Телефон должен быть в формате +7 (XXX) XXX-XX-XX')
            return
        }

        setLoading(true)
        try {
            const res = await fetch('/api/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, phone }),
            })
            if (res.ok) {
                setSuccess('Изменения сохранены')
            } else {
                const data = await res.json().catch(() => ({}))
                setError(data.error || 'Ошибка при сохранении')
            }
        } catch {
            setError('Ошибка соединения')
        } finally {
            setLoading(false)
        }
    }

    if (!user) {
        return <Typography>Загрузка...</Typography>
    }

    return (
        <Card sx={{ maxWidth: 500, mx: 'auto', mt: 4 }}>
            <CardContent>
                <Stack spacing={2}>
                    <Typography variant="h5">Профиль</Typography>

                    {error && <Alert severity="error">{error}</Alert>}
                    {success && <Alert severity="success">{success}</Alert>}

                    <TextField
                        label="Имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                    />

                    <TextField
                        label="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                    />

                    <TextField
                        label="Телефон"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        fullWidth
                        placeholder="+77081113190"
                        error={!!errors.phone}
                        helperText={errors.phone}
                        InputLabelProps={{ shrink: true }}
                    />

                    <Button
                        variant="contained"
                        disabled={loading}
                        onClick={handleSave}
                        sx={{ mt: 2 }}
                    >
                        {loading ? 'Сохранение...' : 'Сохранить'}
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    )
}
