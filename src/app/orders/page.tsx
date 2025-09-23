'use client'

import { Card, CardContent, Typography, Button, Stack } from '@mui/material'
import Grid from '@mui/material/Grid'

type Order = {
    id: number
    status: 'Завершен' | 'В работе' | 'Отменен'
    details: string
    date: string
}

const orders: Order[] = [
    { id: 1, status: 'Завершен', details: 'Детали услуги 1', date: '22.09.2025' },
    { id: 2, status: 'В работе', details: 'Детали услуги 2', date: '20.09.2025' },
    { id: 3, status: 'Отменен', details: 'Детали услуги 3', date: '18.09.2025' },
    { id: 4, status: 'Завершен', details: 'Детали услуги 4', date: '15.09.2025' },
    { id: 5, status: 'В работе', details: 'Детали услуги 5', date: '13.09.2025' },
    { id: 6, status: 'Завершен', details: 'Детали услуги 6', date: '10.09.2025' },
]

function StatusDot({ status }: { status: Order['status'] }) {
    const color =
        status === 'Завершен'
            ? 'success.main'
            : status === 'В работе'
                ? 'warning.main'
                : 'error.main'

    return (
        <Stack direction="row" spacing={1} alignItems="center">
      <span
          style={{
              display: 'inline-block',
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: `var(--mui-palette-${color.replace('.main', '')}-main, gray)`,
          }}
      />
            <Typography variant="body2">{status}</Typography>
        </Stack>
    )
}

export default function OrdersPage() {
    return (
        <Stack spacing={3} sx={{ p: { xs: 2, md: 4 } }}>
            <Typography variant="h4" fontWeight={600}>
                Заказы
            </Typography>

            <Grid container spacing={2}>
                {orders.map((order) => (
                    <Grid key={order.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                        <Card sx={{ borderRadius: 2, height: '100%' }}>
                            <CardContent>
                                <Stack spacing={1.5}>
                                    <StatusDot status={order.status} />
                                    <Typography variant="subtitle1" fontWeight={600}>
                                        {order.details}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {order.date}
                                    </Typography>
                                    <Button variant="outlined" fullWidth>
                                        Повторить заказ
                                    </Button>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Stack>
    )
}
