import { json, withApi } from '@/lib/api.server';

const health = withApi(async () => json({ ok: true }));

export const loader = health;
export const action = health;
