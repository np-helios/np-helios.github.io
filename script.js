document.getElementById('year').textContent = new Date().getFullYear();

// Remove ChatGPT's referral parameter from the visible URL.
const currentUrl = new URL(window.location.href);
if (currentUrl.searchParams.has('utm_source')) {
  currentUrl.searchParams.delete('utm_source');
  window.history.replaceState({}, document.title, currentUrl.pathname + currentUrl.search + currentUrl.hash);
}


// Build the animated attention-map cells used by the project visual.
const attentionMatrix = document.querySelector(".matrix");
if (attentionMatrix && attentionMatrix.childElementCount === 0) {
  for (let i = 0; i < 63; i++) {
    const cell = document.createElement("span");
    cell.style.animationDelay = ((i % 9) * 0.09) + "s";
    attentionMatrix.appendChild(cell);
  }
}
