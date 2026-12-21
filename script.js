document.getElementById('year').textContent = new Date().getFullYear();

// Remove ChatGPT's referral parameter from the visible URL.
const currentUrl = new URL(window.location.href);
if (currentUrl.searchParams.has('utm_source')) {
  currentUrl.searchParams.delete('utm_source');
  window.history.replaceState({}, document.title, currentUrl.pathname + currentUrl.search + currentUrl.hash);
}
