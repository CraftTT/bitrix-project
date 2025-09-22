'use client'

import {usePathname} from "next/navigation";
import Header from "./Header/Header";

export default function HeaderWrapper() {
    const pathname = usePathname();
    const isAuthPage = pathname?.startsWith('/login') || pathname?.startsWith('/register')

    if (isAuthPage) return null
    return <Header />

}