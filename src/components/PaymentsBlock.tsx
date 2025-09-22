import { B24 } from '@/lib/b24'
import { mapDeal } from '@/lib/deals'
import { Card, CardContent, Typography, Stack } from '@mui/material'

export default async function PaymentsBlock() {
    const raw = await B24.listDeals({
        order: { DATE_CREATE: 'DESC' },
        select: ['ID','DATE_CREATE','OPPORTUNITY','STAGE_ID','TITLE'],
    })

    const deals = Array.isArray(raw) ? raw.map(mapDeal).slice(0, 3) : []

    return (
        <Card>
            <CardContent>
                <Typography variant="h6">Последние платежи</Typography>
                <Stack spacing={1}>
                    {deals.map(d => (
                        <Typography key={d.id}>
                            #{d.number} — {d.amountStr} — {d.paid ? 'Оплачено' : 'Не оплачено'}
                        </Typography>
                    ))}
                </Stack>
            </CardContent>
        </Card>
    )
}
