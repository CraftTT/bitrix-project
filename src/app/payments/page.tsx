import { B24 } from '@/lib/b24'
import { mapDeal, DealView } from '@/lib/deals'
import PaymentsTable from '@/components/PaymentsTable'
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
        select: ['ID','DATE_CREATE','OPPORTUNITY','STAGE_ID','TITLE'],
        order: { DATE_CREATE: 'DESC' },
    })

    const deals: DealView[] = Array.isArray(raw) ? raw.map(mapDeal) : []

    const initialFilters = {
        q: typeof searchParams.q === 'string' ? searchParams.q : '',
        status:
            searchParams.status === 'paid' || searchParams.status === 'unpaid'
                ? searchParams.status
                : 'all',
        dateFrom: typeof searchParams.dateFrom === 'string' ? searchParams.dateFrom : '',
        dateTo: typeof searchParams.dateTo === 'string' ? searchParams.dateTo : '',
        amountMin:
            typeof searchParams.amountMin === 'string' && !Number.isNaN(Number(searchParams.amountMin))
                ? Number(searchParams.amountMin)
                : undefined,
        amountMax:
            typeof searchParams.amountMax === 'string' && !Number.isNaN(Number(searchParams.amountMax))
                ? Number(searchParams.amountMax)
                : undefined,
        sortKey:
            searchParams.sortKey === 'number' ||
            searchParams.sortKey === 'dateISO' ||
            searchParams.sortKey === 'amountNumber' ||
            searchParams.sortKey === 'paid'
                ? searchParams.sortKey
                : 'dateISO',
        sortDir: searchParams.sortDir === 'asc' ? 'asc' : 'desc',
    } as const

    return (
        <div style={{ padding: 20 }}>
            <Typography variant="h4" sx={{ mb: 2 }}>Платежи</Typography>
            <PaymentsTable deals={deals} initialFilters={initialFilters} />
        </div>
    )
}
