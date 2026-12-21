// Enable only with the site's own public Google Analytics measurement ID.
(() => {
  const id = '';
  if (!/^G-[A-Z0-9]+$/.test(id) || location.hostname !== 'lorentrix.vercel.app' || navigator.globalPrivacyControl) return;
  const key = 'lorentrix-analytics';
  const footer = document.querySelector('footer');
  const settings = document.createElement('button');
  settings.textContent = 'Analytics preferences';
  settings.style.cssText = 'color:inherit;background:none;border:0;text-decoration:underline;cursor:pointer;font:inherit';
  footer.append(settings);
  const box = document.createElement('dialog');
  box.style.cssText = 'max-width:min(90vw,420px);padding:24px;border-radius:16px;border:1px solid #aecfcd;color:#003d48';
  box.innerHTML = '<form method="dialog" style="display:block"><strong>Optional analytics</strong><p>Allow Google Analytics cookies to measure page visits and successful enquiries? You can change this in the footer.</p><button value="no" style="color:#003d48">Decline</button> <button value="yes" style="color:#003d48">Allow</button></form>';
  document.body.append(box);
  let active = false;
  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function tag(){window.dataLayer.push(arguments)}
    tag('js', new Date());
    tag('config', id, {allow_google_signals:false,allow_ad_personalization_signals:false});
    window.addEventListener('lorentrix:lead', () => tag('event','generate_lead'));
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  settings.onclick = () => { box.returnValue = ''; box.showModal(); };
  box.onclose = () => {
    const answer = box.returnValue;
    if (!answer) return;
    try { localStorage.setItem(key,answer); } catch {}
    if (answer === 'yes') start();
    else if (active) {
      window['ga-disable-' + id] = true;
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (/^_ga(_.*)?$/.test(name)) document.cookie = name + '=;Max-Age=0;path=/';
      }
      location.reload();
    }
  };
  let choice;
  try {choice = localStorage.getItem(key)} catch {return}
  if (choice === 'yes') start();
  else if (!choice) box.showModal();
})();
