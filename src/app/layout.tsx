import './globals.scss'
import type { Metadata } from 'next'
import Providers from './providers'

import HeaderWrapper from "@/components/HeaderWrapper";

export const metadata: Metadata = {
    title: 'Bitrix Test',
    description: 'Dashboard + Payments',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {

    return (
        <html lang="ru">
        <body>
        <Providers>
            <HeaderWrapper />
            <main className="container">{children}</main>
        </Providers>
        </body>
        </html>
    )
}
