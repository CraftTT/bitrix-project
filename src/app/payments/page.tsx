import { B24 } from '@/lib/b24'
import { mapDeal, DealView } from '@/lib/deals'
import PaymentsTable from '@/components/PaymentsTable'
import { Typography } from '@mui/material'

export default async function PaymentsPage() {
    const raw = await B24.listDeals({
        select: ['ID','DATE_CREATE','OPPORTUNITY','STAGE_ID','TITLE'],
        order: { DATE_CREATE: 'DESC' },
    })

    const deals: DealView[] = Array.isArray(raw) ? raw.map(mapDeal) : []

    return (
        <div style={{ padding: 20 }}>
            <Typography variant="h4" sx={{ mb: 2 }}>Платежи</Typography>
            <PaymentsTable deals={deals} />
        </div>
    )
}
