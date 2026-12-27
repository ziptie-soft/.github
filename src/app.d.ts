// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
  /** Absolute site URL with a trailing slash, injected by Vite `define`. */
  const __SITE_URL__: string;
  /** Public contact e-mail, or an empty string when not configured. */
  const __CONTACT_EMAIL__: string;

  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }
}

// oxlint-disable-next-line unicorn/require-module-specifiers -- marks this file as a module so `declare global` is allowed
export {};
