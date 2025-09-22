'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import s from './OrdersSlider.module.scss'

type Item = { id: string; title: string; subtitle?: string; total: number }

const mock: Item[] = Array.from({ length: 8 }).map((_, i) => ({
    id: `ORD-${1000 + i}`,
    title: i % 2 ? 'Чеки для физ. лиц' : 'Счета на оплату для юр. лиц',
    subtitle: 'PDF • 2 страницы',
    total: (i + 1) * 10_000,
}))

export default function OrdersSlider() {
    return (
        <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1.2}
            breakpoints={{
                768: { slidesPerView: 3 },
                1200: { slidesPerView: 4 },
            }}
            className={s.swiper}
        >
            {mock.map((o) => (
                <SwiperSlide key={o.id}>
                    <Card className={s.card} elevation={0} variant="outlined">
                        <CardContent className={s.content}>
                            <Typography variant="subtitle2" color="primary" className={s.id}>
                                {o.id}
                            </Typography>
                            <Typography variant="h6" className={s.title}>
                                {o.title}
                            </Typography>
                            {o.subtitle && (
                                <Typography variant="body2" color="text.secondary">
                                    {o.subtitle}
                                </Typography>
                            )}
                            <div className={s.footer}>
                                <Typography className={s.total}>
                                    {o.total.toLocaleString('ru-RU')} ₸
                                </Typography>
                                <Button size="small" variant="contained">Скачать</Button>
                            </div>
                        </CardContent>
                    </Card>
                </SwiperSlide>
            ))}
        </Swiper>
    )
}
