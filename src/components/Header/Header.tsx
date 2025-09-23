'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
    AppBar, Toolbar, Button, Stack, IconButton, Drawer, List, ListItemButton, ListItemText, Box, useMediaQuery
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import s from './Header.module.scss'

type NavItem = { href: string; label: string }

const NAV: NavItem[] = [
    { href: '/dashboard', label: 'Дашборд' },
    { href: '/orders',    label: 'Заказы'  },
    { href: '/payments',  label: 'Платежи' },
    { href: '/profile',   label: 'Профиль' },
]

export default function Header() {
    const router = useRouter()
    const pathname = usePathname()
    const isDesktop = useMediaQuery('(min-width:900px)')
    const [open, setOpen] = useState(false)

    async function logout() {
        await fetch('/api/auth/logout', { method: 'POST' })
        router.push('/login')
    }
    const isActive = (href: string) => pathname === href || pathname?.startsWith(href + '/')

    const NavBtn = ({ href, children }: { href: string; children: React.ReactNode }) => (
        <Button
            component={Link}
            href={href}
            className={`${s.link} ${isActive(href) ? s.active : ''}`}
            variant={isActive(href) ? 'contained' : 'outlined'}
            size="small"
        >
            {children}
        </Button>
    )

    return (
        <AppBar color="transparent" position="sticky" elevation={0} className={s.header}>
            <Toolbar className={s.wrap}>
                <Box className={s.brand}>
                    <Button component={Link} href="/dashboard" variant="text">LOGO</Button>
                </Box>
                {isDesktop ? (
                    <Stack direction="row" spacing={1} sx={{ flexGrow: 1 }}>
                        {NAV.map(n => <NavBtn key={n.href} href={n.href}>{n.label}</NavBtn>)}
                    </Stack>
                ) : null}
                {isDesktop ? (
                    <Button onClick={logout} variant="text">Выйти</Button>
                ) : (
                    <>
                        <IconButton aria-label="menu" onClick={() => setOpen(true)} sx={{ ml: 'auto' }}>
                            <MenuIcon />
                        </IconButton>
                        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
                            <Box sx={{ width: 260, p: 1 }}>
                                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                                    <Box sx={{ fontWeight: 600, pl: 1 }}>Меню</Box>
                                    <IconButton onClick={() => setOpen(false)}><CloseIcon /></IconButton>
                                </Stack>
                                <List>
                                    {NAV.map(n => (
                                        <ListItemButton
                                            key={n.href}
                                            component={Link}
                                            href={n.href}
                                            selected={isActive(n.href)}
                                            onClick={() => setOpen(false)}
                                        >
                                            <ListItemText primary={n.label} />
                                        </ListItemButton>
                                    ))}
                                </List>
                                <Box sx={{ px: 2, pt: 1 }}>
                                    <Button fullWidth variant="outlined" onClick={logout}>Выйти</Button>
                                </Box>
                            </Box>
                        </Drawer>
                    </>
                )}
            </Toolbar>
        </AppBar>
    )
}
