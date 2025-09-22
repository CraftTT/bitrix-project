import ProfileBlock from '@/components/ProfileBlock'
import OrdersSlider from "@/components/Dashboard/OrdersSlider";
import PaymentsBlock from '@/components/PaymentsBlock'
import BroadcastBlock from '@/components/BroadcastBlock'
import { Stack, Typography } from '@mui/material'

export default async function DashboardPage() {
    return (
        <Stack spacing={4} sx={{ p: 3 }}>
            <Typography variant="h4">Дашборд</Typography>
            <OrdersSlider />
            <ProfileBlock />
            <PaymentsBlock />
            <BroadcastBlock />
        </Stack>
    )
}
