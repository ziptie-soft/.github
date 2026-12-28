import { llmsTxt } from '#lib/server/llms.js';

export const prerender = true;

/** Same content as /llms.txt, for agents that look under /.well-known/. */
export function GET(): Response {
  return new Response(llmsTxt(), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
