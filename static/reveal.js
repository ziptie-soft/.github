// Reveals details for people while keeping them out of the HTML that spam
// and data harvesters scrape: the page carries only reversed strings in data
// attributes, and they are assembled here.
(() => {
  const reverse = (s) => [...s].reverse().join('');
  for (const el of document.querySelectorAll('a[data-email-u][data-email-d]')) {
    const address = `${reverse(el.dataset.emailU)}@${reverse(el.dataset.emailD)}`;
    el.href = `mailto:${address}`;
    el.textContent = address;
    el.removeAttribute('rel');
  }
  for (const el of document.querySelectorAll('[data-reveal]')) {
    el.textContent = reverse(el.dataset.reveal);
  }
})();
