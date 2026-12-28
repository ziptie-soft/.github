import { openApi } from '#lib/server/api.js';

export const prerender = true;

export function GET(): Response {
  return new Response(`${JSON.stringify(openApi(), null, 2)}\n`, {
    headers: { 'content-type': 'application/json' },
  });
}
