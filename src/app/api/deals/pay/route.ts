import { NextResponse } from 'next/server'
import { B24 } from '@/lib/b24'
import { getSession } from '@/lib/auth'

const STAGE_IN_PROGRESS = process.env.B24_STAGE_IN_WORK || 'EXECUTING'

export async function POST(req: Request) {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    try {
        const { id } = await req.json()
        if (!id) return NextResponse.json({ error: 'No id' }, { status: 400 })

        const ok = await B24.setDealStageSmart(id, STAGE_IN_PROGRESS)
        if (!ok) throw new Error('Bitrix update failed')

        return NextResponse.json({ ok: true })
    } catch (e: any) {
        console.error(e)
        return NextResponse.json({ error: e?.message || 'Bitrix error' }, { status: 500 })
    }
}
