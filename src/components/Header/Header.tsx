'use client'

import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { AppBar, Toolbar, Button, Stack } from '@mui/material'

export default function Header() {
    const r = useRouter()
    const p = usePathname()

    async function logout() {
        await fetch('/api/auth/logout', { method: 'POST' })
        r.push('/login')
    }

    const NavBtn = (props: { href: string; children: React.ReactNode }) => (
        <Button
            component={Link}
            href={props.href}
            variant={p === props.href ? 'contained' : 'outlined'}
            size="small"
        >
            {props.children}
        </Button>
    )

    return (
        <AppBar color="transparent" position="sticky" elevation={0}>
            <Toolbar sx={{ gap: 1 }}>
                <Stack direction="row" spacing={1} sx={{ flexGrow: 1 }}>
                    <NavBtn href="/dashboard">Дашборд</NavBtn>
                    <NavBtn href="/orders">Заказы</NavBtn>
                    <NavBtn href="/payments">Платежи</NavBtn>
                    <NavBtn href="/profile">Профиль</NavBtn>
                </Stack>
                <Button onClick={logout} variant="text">Выйти</Button>
            </Toolbar>
        </AppBar>
    )
}
