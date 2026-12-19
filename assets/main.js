// Populate "Last updated" with the document's last-modified date
(function () {
  const target = document.querySelector('[data-last-updated]');
  if (!target) return;
  const d = new Date(document.lastModified);
  const opts = { year: 'numeric', month: 'short', day: 'numeric' };
  target.textContent = d.toLocaleDateString(document.documentElement.lang === 'ru' ? 'ru-RU' : 'en-US', opts);
})();

// Copy-to-clipboard buttons: <button data-copy="text...">
(function () {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      const done = () => {
        const original = btn.textContent;
        btn.textContent = document.documentElement.lang === 'ru' ? 'Скопировано!' : 'Copied!';
        setTimeout(() => { btn.textContent = original; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });
  });
})();

// Mark the current nav link as active based on the page filename
(function () {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach((a) => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();
