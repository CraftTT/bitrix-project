'use client'

import { Stack, Paper, Skeleton, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material'

export default function PaymentsLoading() {
    const rows = Array.from({ length: 6 })

    return (
        <Stack spacing={2} sx={{ p: 2 }}>
            <Skeleton variant="text" width={180} height={36} />

            <Paper sx={{ p: 2 }}>
                <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
                    <Skeleton variant="rounded" width={180} height={40} />
                    <Skeleton variant="rounded" width={320} height={40} />
                    <Skeleton variant="rounded" width={180} height={40} />
                    <Skeleton variant="rounded" width={180} height={40} />
                    <Skeleton variant="rounded" width={140} height={40} />
                    <Skeleton variant="rounded" width={140} height={40} />
                    <Skeleton variant="rounded" width={100} height={40} />
                </Stack>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>№ счёта</TableCell>
                            <TableCell>Дата</TableCell>
                            <TableCell align="right">Сумма</TableCell>
                            <TableCell>Статус</TableCell>
                            <TableCell align="right">Действие</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((_, i) => (
                            <TableRow key={i}>
                                <TableCell><Skeleton width={80} /></TableCell>
                                <TableCell><Skeleton width={140} /></TableCell>
                                <TableCell align="right"><Skeleton width={100} /></TableCell>
                                <TableCell><Skeleton width={120} /></TableCell>
                                <TableCell align="right"><Skeleton width={96} height={32} /></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Stack>
    )
}
