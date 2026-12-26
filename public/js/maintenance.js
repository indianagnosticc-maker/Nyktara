// Maintenance switch. Set to false to open the site for everyone again.
const MAINTENANCE_ON = true;

(function () {
  if (!MAINTENANCE_ON) return;

  // Owner link: open the site once with ?yuki-owner and this device
  // stays allowed in while everyone else sees the break page.
  const params = new URLSearchParams(location.search);
  if (params.has('yuki-owner')) {
    try { localStorage.setItem('ny_owner', '1'); } catch (e) {}
  }
  let isOwner = false;
  try { isOwner = localStorage.getItem('ny_owner') === '1'; } catch (e) {}
  if (isOwner) return;

  document.documentElement.innerHTML =
    '<head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>Nyktara</title></head>' +
    '<body style="margin:0;min-height:100vh;display:flex;align-items:center;' +
    'justify-content:center;background:#0b0b0f;color:#f2f2f5;' +
    'font-family:system-ui,sans-serif;text-align:center;padding:24px">' +
    '<div><h1 style="font-size:28px;margin:0 0 10px">Nyktara</h1>' +
    '<p style="margin:0;opacity:.75">Taking a short break. Back soon.</p></div>' +
    '</body>';
  window.stop();
})();
