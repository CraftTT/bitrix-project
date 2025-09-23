'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Button, Menu, MenuItem, ListItemText } from '@mui/material'
import FilterListIcon from '@mui/icons-material/FilterList'

function fmtDate(d: Date) {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
}

export default function PaymentsFilterMenu() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const open = Boolean(anchorEl)

    const presets = useMemo(() => {
        const now = new Date()
        const d7 = new Date(now); d7.setDate(now.getDate() - 7)
        const d30 = new Date(now); d30.setDate(now.getDate() - 30)

        return [
            { label: 'Все платежи', href: '/payments' },
            { label: 'Оплачено', href: '/payments?status=paid' },
            { label: 'Не оплачено', href: '/payments?status=unpaid' },
            { label: 'За 7 дней', href: `/payments?dateFrom=${fmtDate(d7)}&dateTo=${fmtDate(now)}&sortKey=dateISO&sortDir=desc` },
            { label: 'За 30 дней', href: `/payments?dateFrom=${fmtDate(d30)}&dateTo=${fmtDate(now)}&sortKey=dateISO&sortDir=desc` },
            { label: 'Сумма > 100 000', href: `/payments?amountMin=100000&sortKey=amountNumber&sortDir=desc` },
        ]
    }, [])

    return (
        <>
            <Button
                variant="outlined"
                size="small"
                startIcon={<FilterListIcon />}
                onClick={(e) => setAnchorEl(e.currentTarget)}
            >
                Фильтры
            </Button>

            <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
                {presets.map(p => (
                    <MenuItem
                        key={p.label}
                        component={Link}
                        href={p.href}
                        onClick={() => setAnchorEl(null)}
                    >
                        <ListItemText>{p.label}</ListItemText>
                    </MenuItem>
                ))}
            </Menu>
        </>
    )
}
