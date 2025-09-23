'use client'

import { Card, CardContent, Typography } from '@mui/material'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import s from './OrdersSlider.module.scss'

type Order = {
    id: number
    title: string
    subtitle?: string
}

const MOCK: Order[] = Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    title: `Заказ #${i + 1}`,
    subtitle: 'Описание заказа',
}))

export default function OrdersSlider() {
    const items = MOCK

    return (
        <div className={s.slider}>
            <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                spaceBetween={16}
                slidesPerView={1.2}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    960: { slidesPerView: 3 },
                    1280: { slidesPerView: 4 }
                }}
            >
                {items.map((x) => (
                    <SwiperSlide key={x.id}>
                        <Card className={s.card} elevation={1}>
                            <CardContent className={s.cardContent}>
                                <Typography variant="subtitle1" fontWeight={600}>
                                    {x.title}
                                </Typography>
                                {x.subtitle && (
                                    <Typography variant="body2" color="text.secondary">
                                        {x.subtitle}
                                    </Typography>
                                )}
                            </CardContent>
                        </Card>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}
