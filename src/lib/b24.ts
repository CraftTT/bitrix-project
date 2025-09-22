const BASE = process.env.BITRIX_WEBHOOK_URL;

type ContactPayload = {
    email: string;
    name?: string;
    phone?: string;
};

function build(method: string): string {
    return `${BASE}/${method}`;
}

async function call<T = any>(method: string, params: Record<string, any> = {}): Promise<T> {
    const url = new URL(build(method));

    for (const [k, v] of Object.entries(params)) {
        url.searchParams.append(k, typeof v === "string" ? v : JSON.stringify(v));
    }

    const res = await fetch(url.toString(), { cache: "no-store" });
    const json = await res.json();

    if (!res.ok || json.error) {
        throw new Error(json.error_description || json.error || `Bitrix ${method} failed`);
    }

    return json.result as T;
}

export const B24 = {
    async createContact({ email, name, phone }: ContactPayload) {
        return call<number>("crm.contact.add.json", {
            fields: {
                NAME: name ?? email,
                EMAIL: [{ VALUE: email, VALUE_TYPE: "WORK" }],
                PHONE: phone ? [{ VALUE: phone, VALUE_TYPE: "WORK" }] : [],
            },
        });
    },

    async listDeals(params?: { filter?: any; select?: string[]; order?: any }) {
        return call<any[]>("crm.deal.list.json", {
            filter: params?.filter || {},
            select:
                params?.select || ["ID", "DATE_CREATE", "OPPORTUNITY", "STAGE_ID", "TITLE"],
            order: params?.order || { DATE_CREATE: "DESC" },
        });
    },

    async setDealStage(id: string | number, stageId: string) {
        return call<boolean>("crm.deal.update.json", {
            id,
            fields: { STAGE_ID: stageId },
        });
    },

    async getProfile() {
        return call<any>("profile.json");
    },
};
