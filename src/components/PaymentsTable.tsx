'use client'

import { useMemo, useState } from 'react'
import {
    Table, TableHead, TableRow, TableCell, TableBody,
    Stack, TextField, Select, MenuItem, Button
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

type InitialFilters = Partial<{
    q: string
    status: 'all' | 'paid' | 'unpaid'
    dateFrom: string
    dateTo: string
    amountMin: number
    amountMax: number
    sortKey: SortKey
    sortDir: SortDir
}>

const IN_WORK_KEY = process.env.NEXT_PUBLIC_B24_STAGE_IN_WORK || 'EXECUTING'

function withPipelinePrefix(currentStage: string, baseKey: string) {
    const m = currentStage.match(/^(C\d+:)/)
    const prefix = m ? m[1] : ''
    return `${prefix}${baseKey}`
}

export default function PaymentsTable({
                                          deals,
                                          initialFilters
                                      }: {
    deals: DealView[]
    initialFilters?: InitialFilters
}) {
    const [rows, setRows] = useState<DealView[]>(deals)

    const [q, setQ] = useState(initialFilters?.q ?? '')
    const [status, setStatus] = useState<'all'|'paid'|'unpaid'>(initialFilters?.status ?? 'all')
    const [dateFrom, setDateFrom] = useState(initialFilters?.dateFrom ?? '')
    const [dateTo, setDateTo] = useState(initialFilters?.dateTo ?? '')
    const [amountMin, setAmountMin] = useState<number | ''>(initialFilters?.amountMin ?? '')
    const [amountMax, setAmountMax] = useState<number | ''>(initialFilters?.amountMax ?? '')
    const [sortKey, setSortKey] = useState<SortKey>(initialFilters?.sortKey ?? 'dateISO')
    const [sortDir, setSortDir] = useState<SortDir>(initialFilters?.sortDir ?? 'desc')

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
        let list = rows

        if (status !== 'all') {
            list = list.filter(d => (status === 'paid' ? d.paid : !d.paid))
        }

        const text = q.trim().toLowerCase()
        if (text) {
            list = list.filter(d =>
                d.number.includes(text) ||
                (d.title?.toLowerCase().includes(text) ?? false)
            )
        }

        if (dateFrom) {
            const fromTs = new Date(dateFrom).getTime()
            list = list.filter(d => new Date(d.dateISO).getTime() >= fromTs)
        }
        if (dateTo) {
            const toTs = new Date(dateTo + 'T23:59:59.999Z').getTime()
            list = list.filter(d => new Date(d.dateISO).getTime() <= toTs)
        }

        const min = typeof amountMin === 'number' ? amountMin : undefined
        const max = typeof amountMax === 'number' ? amountMax : undefined
        if (min !== undefined) list = list.filter(d => d.amountNumber >= min)
        if (max !== undefined) list = list.filter(d => d.amountNumber <= max)

        const sorted = [...list].sort((a, b) => {
            const A = a[sortKey] as any
            const B = b[sortKey] as any
            if (A < B) return sortDir === 'asc' ? -1 : 1
            if (A > B) return sortDir === 'asc' ? 1 : -1
            return 0
        })

        return sorted
    }, [rows, q, status, dateFrom, dateTo, amountMin, amountMax, sortKey, sortDir])

    async function pay(id: number) {
        setBusyId(id)
        try {
            const res = await fetch('/api/deals/pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok || data?.ok !== true) {
                throw new Error(data?.error || 'Оплата не прошла')
            }

            setRows(prev =>
                prev.map(d =>
                    d.id === id
                        ? { ...d, paid: true, stage: withPipelinePrefix(d.stage || '', IN_WORK_KEY) }
                        : d
                )
            )
        } catch (e: any) {
            alert(e?.message || 'Ошибка при оплате')
        } finally {
            setBusyId(null)
        }
    }

    const SortBtn = ({ k, children }:{ k: SortKey; children: React.ReactNode }) => (
        <Stack
            direction="row"
            alignItems="center"
            spacing={0.5}
            sx={{ cursor: 'pointer', userSelect: 'none' }}
            onClick={() => toggleSort(k)}
        >
            {children}
            {sortKey === k ? (sortDir === 'asc' ? <ArrowDropUpIcon/> : <ArrowDropDownIcon/>) : null}
        </Stack>
    )

    function resetFilters() {
        setQ('')
        setStatus('all')
        setDateFrom('')
        setDateTo('')
        setAmountMin('')
        setAmountMax('')
        setSortKey('dateISO')
        setSortDir('desc')
    }

    return (
        <Stack spacing={2}>
            <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} useFlexGap flexWrap="wrap">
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

                <TextField
                    label="Дата с"
                    type="date"
                    size="small"
                    value={dateFrom}
                    onChange={e => setDateFrom(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    label="Дата по"
                    type="date"
                    size="small"
                    value={dateTo}
                    onChange={e => setDateTo(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                />

                <TextField
                    label="Сумма от"
                    type="number"
                    size="small"
                    value={amountMin}
                    onChange={e => setAmountMin(e.target.value === '' ? '' : Number(e.target.value))}
                    sx={{ maxWidth: 140 }}
                    inputProps={{ min: 0 }}
                />
                <TextField
                    label="Сумма до"
                    type="number"
                    size="small"
                    value={amountMax}
                    onChange={e => setAmountMax(e.target.value === '' ? '' : Number(e.target.value))}
                    sx={{ maxWidth: 140 }}
                    inputProps={{ min: 0 }}
                />

                <Button size="small" variant="outlined" onClick={resetFilters}>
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
