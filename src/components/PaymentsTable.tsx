'use client'

import { useMemo, useState } from 'react'
import {
    Table, TableHead, TableRow, TableCell, TableBody,
    Stack, TextField, Select, MenuItem, Button, IconButton
} from '@mui/material'
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'

export type DealView = {
    id: number
    number: string
    dateISO: string
    dateStr: string
    amountNumber: number
    amountStr: string
    stage: string
    paid: boolean
    title?: string
}

type SortKey = 'number' | 'dateISO' | 'amountNumber' | 'paid'
type SortDir = 'asc' | 'desc'

export default function PaymentsTable({ deals }: { deals: DealView[] }) {
    const [rows, setRows] = useState<DealView[]>(deals)
    const [q, setQ] = useState('')
    const [status, setStatus] = useState<'all'|'paid'|'unpaid'>('all')
    const [sortKey, setSortKey] = useState<SortKey>('dateISO')
    const [sortDir, setSortDir] = useState<SortDir>('desc')
    const [busyId, setBusyId] = useState<number | null>(null)

    function toggleSort(key: SortKey) {
        if (sortKey === key) {
            setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
        } else {
            setSortKey(key)
            setSortDir('asc')
        }
    }

    const filtered = useMemo(() => {
        const byStatus = rows.filter(d => {
            if (status === 'all') return true
            return status === 'paid' ? d.paid : !d.paid
        })

        const text = q.trim().toLowerCase()
        const byText = text
            ? byStatus.filter(d =>
                d.number.includes(text) ||
                (d.title?.toLowerCase().includes(text) ?? false)
            )
            : byStatus

        const sorted = [...byText].sort((a, b) => {
            const A = a[sortKey]
            const B = b[sortKey]
            if (A < B) return sortDir === 'asc' ? -1 : 1
            if (A > B) return sortDir === 'asc' ? 1 : -1
            return 0
        })

        return sorted
    }, [rows, q, status, sortKey, sortDir])

    async function pay(id: number) {
        setBusyId(id)
        try {
            const res = await fetch('/api/deals/pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            })
            if (res.ok) {
                // оптимистично отмечаем как оплачено
                setRows(prev => prev.map(d => d.id === id ? { ...d, paid: true, stage: 'EXECUTING' } : d))
            }
        } finally {
            setBusyId(null)
        }
    }

    const SortBtn = ({ k, children }:{ k: SortKey; children: React.ReactNode }) => (
        <Stack direction="row" alignItems="center" spacing={0.5} sx={{ cursor: 'pointer' }} onClick={() => toggleSort(k)}>
            {children}
            {sortKey === k ? (sortDir === 'asc' ? <ArrowDropUpIcon/> : <ArrowDropDownIcon/>) : null}
        </Stack>
    )

    return (
        <Stack spacing={2}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Select size="small" value={status} onChange={e => setStatus(e.target.value as any)} sx={{ width: 180 }}>
                    <MenuItem value="all">Все</MenuItem>
                    <MenuItem value="paid">Оплачено</MenuItem>
                    <MenuItem value="unpaid">Не оплачено</MenuItem>
                </Select>
                <TextField
                    size="small"
                    placeholder="Поиск: номер / название"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                    sx={{ maxWidth: 320 }}
                />
                <Button size="small" variant="outlined" onClick={() => { setQ(''); setStatus('all'); }}>
                    Сбросить
                </Button>
            </Stack>

            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell><SortBtn k="number">№ счёта</SortBtn></TableCell>
                        <TableCell><SortBtn k="dateISO">Дата</SortBtn></TableCell>
                        <TableCell align="right"><SortBtn k="amountNumber">Сумма</SortBtn></TableCell>
                        <TableCell><SortBtn k="paid">Статус</SortBtn></TableCell>
                        <TableCell align="right">Действие</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {filtered.map(d => (
                        <TableRow key={d.id} hover>
                            <TableCell>{d.number}</TableCell>
                            <TableCell>{d.dateStr}</TableCell>
                            <TableCell align="right">{d.amountStr}</TableCell>
                            <TableCell sx={{ color: d.paid ? 'primary.main' : 'text.secondary' }}>
                                {d.paid ? 'Оплачено' : 'Не оплачено'} ({d.stage})
                            </TableCell>
                            <TableCell align="right">
                                <Button
                                    size="small"
                                    variant="contained"
                                    disabled={d.paid || busyId === d.id}
                                    onClick={() => pay(d.id)}
                                >
                                    {d.paid ? '—' : busyId === d.id ? 'Оплата…' : 'Оплатить'}
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                    {filtered.length === 0 && (
                        <TableRow><TableCell colSpan={5}>Нет данных</TableCell></TableRow>
                    )}
                </TableBody>
            </Table>
        </Stack>
    )
}
