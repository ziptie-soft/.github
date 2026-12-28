// Reveals the contact e-mail for people while keeping it out of the HTML that
// spam harvesters scrape: the page carries only the reversed user and domain
// parts in data attributes, and the address is assembled here.
(() => {
  const reverse = (s) => [...s].reverse().join('');
  for (const el of document.querySelectorAll('a[data-email-u][data-email-d]')) {
    const address = `${reverse(el.dataset.emailU)}@${reverse(el.dataset.emailD)}`;
    el.href = `mailto:${address}`;
    el.textContent = address;
    el.removeAttribute('rel');
  }
})();
