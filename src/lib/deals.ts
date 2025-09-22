export type DealRaw = {
    ID: string
    DATE_CREATE: string
    OPPORTUNITY?: string | number | null
    STAGE_ID: string
    TITLE?: string
}

export type DealView = {
    id: number
    number: string
    dateISO: string
    dateStr: string
    amountNumber: number
    amountStr: string
    stage: string
    paid: boolean
    title?: string
}

const STAGE_IN_WORK = process.env.B24_STAGE_IN_WORK || 'EXECUTING'

const STAGES_ORDER = [
    'NEW',
    'PREPARATION',
    'PREPAYMENT_INVOICE',
    'EXECUTING',       // "В работе"
    'FINAL_INVOICE',
    'WON',
]

export function normalizeStageId(stageId: string): string {
    const parts = (stageId || '').split(':')
    return parts[parts.length - 1]
}

export function isPaidStage(stage: string): boolean {
    const s = normalizeStageId(stage)
    const a = STAGES_ORDER.indexOf(s)
    const b = STAGES_ORDER.indexOf(STAGE_IN_WORK)
    if (a === -1 || b === -1) return s === STAGE_IN_WORK || s === 'WON' || s === 'FINAL_INVOICE'
    return a >= b
}

export function mapDeal(d: DealRaw): DealView {
    const stage = normalizeStageId(d.STAGE_ID)
    const amountRaw = d.OPPORTUNITY ?? 0
    const amountNumber =
        typeof amountRaw === 'string' ? Number(amountRaw) : Number(amountRaw)

    let date: Date
    try {
        const normalized = d.DATE_CREATE.replace(' ', 'T')
        date = new Date(normalized)
        if (isNaN(date.getTime())) {
            throw new Error("Invalid date")
        }
    } catch {
        date = new Date()
    }

    return {
        id: Number(d.ID),
        number: String(d.ID),
        dateISO: date.toISOString(),
        dateStr: date.toLocaleString('ru-RU'),
        amountNumber: Number.isFinite(amountNumber) ? amountNumber : 0,
        amountStr: `${(Number.isFinite(amountNumber) ? amountNumber : 0).toLocaleString('ru-RU')} тг`,
        stage,
        paid: isPaidStage(stage),
        title: d.TITLE,
    }
}
