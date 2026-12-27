import { llmsTxt } from '#lib/server/llms.js';

export const prerender = true;

export function GET(): Response {
  return new Response(llmsTxt(), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
