/* Approved temporary 2026/27 season. No storage, network calls, or change to site controls. */
(function () {
  'use strict';
  const start = 1798322400000; // 2026-12-26 22:00 UTC
  const stop = 1799618400000;  // 2027-01-10 22:00 UTC
  const now = Date.now();
  if (now < start || now >= stop) return;
  const header = document.querySelector('header');
  const main = document.querySelector('main');
  if (!header && !main) return;
  const layer = document.createElement('div');
  layer.className = 'otz-holiday ' + (location.pathname === '/' || location.pathname === '/index.html' ? 'holiday-home' : 'holiday-small');
  layer.setAttribute('aria-hidden', 'true');
  if (header) header.after(layer);
  else { layer.className += ' holiday-no-header'; main.prepend(layer); }
  setTimeout(function () { layer.remove(); }, stop - now);
}());
