'use client'

import { useEffect, useMemo, useState } from 'react'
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

export type Filters = {
    q: string
    status: 'all' | 'paid' | 'unpaid'
    dateFrom: string
    dateTo: string
    amountMin: number | ''
    amountMax: number | ''
    sortKey: SortKey
    sortDir: SortDir
}

const STORAGE_KEY = 'payments-filters'

type PaymentsTableProps = {
    deals: DealView[]
    initialFilters?: Filters
}

export default function PaymentsTable({ deals, initialFilters }: PaymentsTableProps) {
    const [rows, setRows] = useState<DealView[]>(deals)
    const [busyId, setBusyId] = useState<number | null>(null)

    const [filters, setFilters] = useState<Filters>(() => {
        if (initialFilters) {
            return {
                ...initialFilters,
                amountMin: initialFilters.amountMin ?? '',
                amountMax: initialFilters.amountMax ?? '',
            }
        }
        if (typeof window !== 'undefined') {
            const raw = localStorage.getItem(STORAGE_KEY)
            if (raw) return JSON.parse(raw) as Filters
        }
        return {
            q: '',
            status: 'all',
            dateFrom: '',
            dateTo: '',
            amountMin: '',
            amountMax: '',
            sortKey: 'dateISO',
            sortDir: 'desc',
        }
    })

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(filters))
        }
    }, [filters])

    function toggleSort(key: SortKey) {
        setFilters(prev => ({
            ...prev,
            sortKey: key,
            sortDir: prev.sortKey === key && prev.sortDir === 'asc' ? 'desc' : 'asc'
        }))
    }

    const filtered = useMemo(() => {
        let data = rows

        data = data.filter(d => {
            if (filters.status === 'all') return true
            return filters.status === 'paid' ? d.paid : !d.paid
        })

        const text = filters.q.trim().toLowerCase()
        if (text) {
            data = data.filter(d =>
                d.number.includes(text) ||
                (d.title?.toLowerCase().includes(text) ?? false)
            )
        }

        if (filters.dateFrom) {
            data = data.filter(d => d.dateISO >= filters.dateFrom)
        }
        if (filters.dateTo) {
            data = data.filter(d => d.dateISO <= filters.dateTo)
        }

        if (filters.amountMin !== '') {
            data = data.filter(d => d.amountNumber >= Number(filters.amountMin))
        }
        if (filters.amountMax !== '') {
            data = data.filter(d => d.amountNumber <= Number(filters.amountMax))
        }

        return [...data].sort((a, b) => {
            const A = a[filters.sortKey]
            const B = b[filters.sortKey]
            if (A < B) return filters.sortDir === 'asc' ? -1 : 1
            if (A > B) return filters.sortDir === 'asc' ? 1 : -1
            return 0
        })
    }, [rows, filters])

    async function pay(id: number) {
        setBusyId(id)
        try {
            const res = await fetch('/api/deals/pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            })
            if (res.ok) {
                setRows(prev =>
                    prev.map(d =>
                        d.id === id ? { ...d, paid: true, stage: 'EXECUTING' } : d
                    )
                )
            }
        } finally {
            setBusyId(null)
        }
    }

    const SortBtn = ({ k, children }: { k: SortKey; children: React.ReactNode }) => (
        <Stack
            direction="row"
            alignItems="center"
            spacing={0.5}
            sx={{ cursor: 'pointer' }}
            onClick={() => toggleSort(k)}
        >
            {children}
            {filters.sortKey === k ? (filters.sortDir === 'asc' ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />) : null}
        </Stack>
    )

    return (
        <Stack spacing={2}>
            {/* панель фильтров */}
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={2}
                flexWrap="wrap"
                alignItems="center"
                sx={{
                    '& .MuiFormControl-root': { minWidth: 160 },
                    '& .MuiInputBase-root': { height: 40 },
                }}
            >
                <Select
                    size="small"
                    value={filters.status}
                    onChange={e => setFilters(prev => ({ ...prev, status: e.target.value as any }))}
                    sx={{ width: 180 }}
                >
                    <MenuItem value="all">Все</MenuItem>
                    <MenuItem value="paid">Оплачено</MenuItem>
                    <MenuItem value="unpaid">Не оплачено</MenuItem>
                </Select>

                <TextField
                    size="small"
                    placeholder="Поиск: номер / название"
                    value={filters.q}
                    onChange={e => setFilters(prev => ({ ...prev, q: e.target.value }))}
                    sx={{ width: 220 }}
                />

                <TextField
                    type="date"
                    size="small"
                    label="Дата от"
                    InputLabelProps={{ shrink: true }}
                    value={filters.dateFrom}
                    onChange={e => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
                    sx={{ width: 160 }}
                />

                <TextField
                    type="date"
                    size="small"
                    label="Дата до"
                    InputLabelProps={{ shrink: true }}
                    value={filters.dateTo}
                    onChange={e => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
                    sx={{ width: 160 }}
                />

                <TextField
                    type="number"
                    size="small"
                    label="Сумма от"
                    InputLabelProps={{ shrink: true }}
                    value={filters.amountMin}
                    onChange={e => setFilters(prev => ({ ...prev, amountMin: e.target.value ? Number(e.target.value) : '' }))}
                    sx={{ width: 160 }}
                />

                <TextField
                    type="number"
                    size="small"
                    label="Сумма до"
                    InputLabelProps={{ shrink: true }}
                    value={filters.amountMax}
                    onChange={e => setFilters(prev => ({ ...prev, amountMax: e.target.value ? Number(e.target.value) : '' }))}
                    sx={{ width: 160 }}
                />

                <Button
                    size="small"
                    variant="outlined"
                    onClick={() => setFilters({
                        q: '',
                        status: 'all',
                        dateFrom: '',
                        dateTo: '',
                        amountMin: '',
                        amountMax: '',
                        sortKey: 'dateISO',
                        sortDir: 'desc'
                    })}
                    sx={{ ml: { md: 'auto' } }}
                >
                    Сбросить
                </Button>
            </Stack>

            {/* таблица */}
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell><SortBtn k="number">№ счёта</SortBtn></TableCell>
                        <TableCell><SortBtn k="dateISO">Дата</SortBtn></TableCell>
                        <TableCell
                            align="right"
                            sx={{ width: 180, pr: 3 }}
                        >
                            <SortBtn k="amountNumber">Сумма</SortBtn>
                        </TableCell>
                        <TableCell><SortBtn k="paid">Статус</SortBtn></TableCell>
                        <TableCell align="right">Действие</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {filtered.map(d => (
                        <TableRow key={d.id} hover>
                            <TableCell>{d.number}</TableCell>
                            <TableCell>{new Date(d.dateISO).toLocaleDateString('ru-RU')}</TableCell>
                            <TableCell
                                align="right"
                                sx={{ width: 180, pr: 3, whiteSpace: 'nowrap' }}
                            >
                                {d.amountStr}
                            </TableCell>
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
