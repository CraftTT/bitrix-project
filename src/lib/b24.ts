const BASE = process.env.BITRIX_WEBHOOK_URL!;

type B24Result<T> = { result: T; error?: string; error_description?: string };

function build(method: string) {
    return `${BASE}/${method}`;
}

async function call<T = any>(method: string, params: Record<string, any> = {}) {
    const url = new URL(build(method));
    for (const [k, v] of Object.entries(params)) {
        url.searchParams.append(k, typeof v === 'string' ? v : JSON.stringify(v));
    }
    const res = await fetch(url.toString(), { cache: 'no-store' });
    const json = (await res.json()) as B24Result<T>;
    if (!res.ok || (json as any).error) {
        throw new Error(json.error_description || (json as any).error || `Bitrix ${method} failed`);
    }
    return json.result;
}

export const B24 = {
    createContact(fields: any) {
        return call<number>('crm.contact.add.json', { fields });
    },
    listDeals(params?: {
        filter?: Record<string, string | number>;
        select?: string[];
        order?: Record<string, 'ASC' | 'DESC'>;
    }) {
        const payload: Record<string, string> = {};

        const select = params?.select ?? ['ID', 'DATE_CREATE', 'OPPORTUNITY', 'STAGE_ID', 'TITLE'];
        select.forEach((field, i) => {
            payload[`select[${i}]`] = field;
        });

        const order = params?.order ?? { DATE_CREATE: 'DESC' };
        Object.entries(order).forEach(([k, v]) => {
            payload[`order[${k}]`] = v;
        });

        if (params?.filter) {
            Object.entries(params.filter).forEach(([k, v]) => {
                payload[`filter[${k}]`] = String(v);
            });
        }

        return call('crm.deal.list.json', payload);
    },
    setDealStage(id: string | number, stageId: string) {
        return call<boolean>('crm.deal.update.json', { id, fields: { STAGE_ID: stageId } });
    },
};
