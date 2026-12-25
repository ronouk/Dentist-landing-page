async page => {
  await page.evaluate(() => {
    const wrap = document.createElement('div');
    wrap.id = 'fv-compare';
    wrap.style.cssText = 'position:fixed;top:120px;left:32px;z-index:99999;display:flex;gap:14px;align-items:center;padding:12px;border-radius:12px;background:#101418;border:1px solid #2a323b;box-shadow:0 20px 60px rgba(0,0,0,0.45)';
    const makeLabel = t => { const s = document.createElement('span'); s.textContent = t; s.style.cssText = 'font:10px sans-serif;color:#c8f250'; return s; };
    const ln = () => { const s = document.createElement('div'); s.style.cssText = 'width:1px;height:32px;background:#2a323b'; return s; };

    const favIcon = document.createElement('img');
    favIcon.src = '/favicon.svg?v=' + Date.now();
    favIcon.style.cssText = 'width:64px;height:64px;display:block;image-rendering:auto';
    favIcon.alt = 'favicon';
    const lab1 = makeLabel('favicon');

    const toothIcon = document.createElement('img');
    toothIcon.src = '/favicon.svg?v=' + Date.now();
    toothIcon.style.cssText = 'width:64px;height:64px;display:block;image-rendering:auto';
    toothIcon.alt = 'logo mark';
    const lab2 = makeLabel('logo mark (same tooth path)');

    wrap.append(favIcon, lab1, ln(), toothIcon, lab2);
    document.body.appendChild(wrap);
  });
  return 'injected';
}
