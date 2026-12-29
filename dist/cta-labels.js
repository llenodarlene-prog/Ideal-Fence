/* One primary quote action throughout the preview. */
(() => {
  document.querySelectorAll('a[href="/contact/"]').forEach(link => {
    if (/^Request a Free (Fence )?Quote$/i.test(link.textContent.trim())) {
      link.textContent = 'Request a Free Fence Quote';
    }
  });
})();
