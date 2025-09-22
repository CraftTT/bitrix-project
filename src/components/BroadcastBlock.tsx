import { Card, CardContent, Typography } from '@mui/material'

export default function BroadcastBlock() {
    return (
        <Card>
            <CardContent>
                <Typography variant="h6">Трансляция</Typography>
                <Typography color="text.secondary">Видео/плейсхолдер</Typography>
            </CardContent>
        </Card>
    )
}
