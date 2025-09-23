import { B24 } from '@/lib/b24'
import { mapDeal } from '@/lib/deals'
import Link from 'next/link'
import { Card, CardContent, Typography, Stack, Button } from '@mui/material'
import PaymentsFilterMenu from '@/components/PaymentsFilterMenu'

export default async function PaymentsBlock() {
    const raw = await B24.listDeals({
        order: { DATE_CREATE: 'DESC' },
        select: ['ID','DATE_CREATE','OPPORTUNITY','STAGE_ID','TITLE'],
    })

    const deals = Array.isArray(raw) ? raw.map(mapDeal).slice(0, 3) : []

    return (
        <Card>
            <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="h6">Последние платежи</Typography>
                    <Stack direction="row" spacing={1}>
                        <PaymentsFilterMenu />
                        <Button component={Link} href="/payments" size="small" variant="text">
                            Все
                        </Button>
                    </Stack>
                </Stack>

                <Stack spacing={1}>
                    {deals.map(d => (
                        <Typography key={d.id}>
                            #{d.number} — {d.amountStr} — {d.paid ? 'Оплачено' : 'Не оплачено'}
                        </Typography>
                    ))}
                    {!deals.length && (
                        <Typography color="text.secondary">Нет данных</Typography>
                    )}
                </Stack>
            </CardContent>
        </Card>
    )
}
