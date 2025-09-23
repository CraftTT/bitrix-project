import { B24 } from '@/lib/b24'
import { mapDeal, DealView } from '@/lib/deals'
import PaymentsTable, { Filters } from '@/components/PaymentsTable'
import { Typography } from '@mui/material'

type SP = {
    q?: string
    status?: 'all' | 'paid' | 'unpaid'
    dateFrom?: string
    dateTo?: string
    amountMin?: string
    amountMax?: string
    sortKey?: 'number' | 'dateISO' | 'amountNumber' | 'paid'
    sortDir?: 'asc' | 'desc'
}

export default async function PaymentsPage({ searchParams }: { searchParams: SP }) {
    const raw = await B24.listDeals({
        select: ['ID', 'DATE_CREATE', 'OPPORTUNITY', 'STAGE_ID', 'TITLE'],
        order: { DATE_CREATE: 'DESC' },
    })

    const deals: DealView[] = Array.isArray(raw) ? raw.map(mapDeal) : []

    const initialFilters: Filters = {
        q: searchParams.q ?? '',
        status:
            searchParams.status === 'paid' || searchParams.status === 'unpaid'
                ? searchParams.status
                : 'all',
        dateFrom: searchParams.dateFrom ?? '',
        dateTo: searchParams.dateTo ?? '',
        amountMin:
            searchParams.amountMin && !Number.isNaN(Number(searchParams.amountMin))
                ? Number(searchParams.amountMin)
                : '',
        amountMax:
            searchParams.amountMax && !Number.isNaN(Number(searchParams.amountMax))
                ? Number(searchParams.amountMax)
                : '',
        sortKey:
            searchParams.sortKey === 'number' ||
            searchParams.sortKey === 'dateISO' ||
            searchParams.sortKey === 'amountNumber' ||
            searchParams.sortKey === 'paid'
                ? searchParams.sortKey
                : 'dateISO',
        sortDir: searchParams.sortDir === 'asc' ? 'asc' : 'desc',
    }

    return (
        <div style={{ padding: 20 }}>
            <Typography variant="h4" sx={{ mb: 2 }}>
                Платежи
            </Typography>
            <PaymentsTable deals={deals} initialFilters={initialFilters} />
        </div>
    )
}
