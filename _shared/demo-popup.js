/* Mehedi Hasan Miad - LIVE DEMO popup for client demos (approved 2026-12-13).
   Shared asset: one include line per demo:
   <script src="../_shared/demo-popup.js" data-lang="bn"></script>  (or data-lang="en") */
/* Visitor counter: per-demo, owner opt-out ?mehedi=1 */
(function(){try{var q=new URLSearchParams(location.search);if(q.get('mehedi')==='1')localStorage.setItem('miad-no-track','1');if(q.get('mehedi')==='0')localStorage.removeItem('miad-no-track');if(localStorage.getItem('miad-no-track')==='1'||localStorage.getItem('samsui-no-track')==='1')return;var parts=location.pathname.split('/').filter(Boolean);var slug='home';var i=parts.indexOf('client-demos');if(i>=0&&parts[i+1])slug=parts[i+1];else if(parts[0])slug=parts[0];slug=slug.toLowerCase().replace(/[^a-z0-9-]/g,'-');var sk='miad-counted-'+slug;if(sessionStorage.getItem(sk))return;sessionStorage.setItem(sk,'1');fetch('https://countapi.mileshilliard.com/api/v1/hit/miad223-demo-'+slug+'-2026',{mode:'no-cors',keepalive:true}).catch(function(){});}catch(e){}})();

(function () {
  'use strict';
  var KEY = 'miadDemoPopupClosed';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  var script = document.currentScript;
  var lang = (script && script.getAttribute('data-lang')) || 'bn';
  var delayMs = parseInt(script && script.getAttribute('data-delay-ms'), 10) || 10000;
  var T = lang === 'en' ? {
    heading: 'This is a live demo website',
    text: 'This demo will be removed after 7 days.<br>Please confirm your order within 7 days.',
    portfolio: 'View my portfolio',
    order: 'Order a Website',
    close: 'View the website'
  } : {
    heading: '\u098f\u099f\u09be \u098f\u0995\u099f\u09be \u09b2\u09be\u0987\u09ad \u09a1\u09c7\u09ae\u09cb \u0993\u09af\u09bc\u09c7\u09ac\u09b8\u09be\u0987\u099f',
    text: '\u098f\u0987 \u09a1\u09c7\u09ae\u09cb\u099f\u09bf \u09ed \u09a6\u09bf\u09a8 \u09aa\u09b0 \u09ae\u09c1\u099b\u09c7 \u09af\u09be\u09ac\u09c7\u0964<br>\u09ed \u09a6\u09bf\u09a8\u09c7\u09b0 \u09ae\u09a7\u09cd\u09af\u09c7 \u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u0995\u09a8\u09ab\u09be\u09b0\u09cd\u09ae \u0995\u09b0\u09c7 \u09a8\u09bf\u09a8\u0964',
    portfolio: '\u0986\u09ae\u09be\u09b0 \u09aa\u09cb\u09b0\u09cd\u099f\u09ab\u09cb\u09b2\u09bf\u0993 \u09a6\u09c7\u0996\u09c1\u09a8',
    order: '\u0993\u09af\u09bc\u09c7\u09ac\u09b8\u09be\u0987\u099f \u0985\u09b0\u09cd\u09a1\u09be\u09b0 \u0995\u09b0\u09c1\u09a8',
    close: '\u0993\u09af\u09bc\u09c7\u09ac\u09b8\u09be\u0987\u099f\u099f\u09be \u09a6\u09c7\u0996\u09bf'
  };
  var PHOTO = 'data:image/jpeg;base64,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';

  var css = [
    '.mdp-overlay{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;background:rgba(8,24,64,.48);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);opacity:0;transition:opacity .35s ease;font-family:"Hind Siliguri","Noto Sans Bengali",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    '.mdp-overlay.mdp-show{opacity:1}',
    '.mdp-card{position:relative;width:100%;max-width:420px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;box-sizing:border-box;text-align:center;padding:30px 26px 26px;border-radius:30px;border:2px solid #2f7bff;background:linear-gradient(165deg,rgba(240,247,255,.94),rgba(205,227,255,.90));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(4,20,60,.45),inset 0 1px 0 rgba(255,255,255,.85);transform:scale(.92) translateY(14px);transition:transform .35s cubic-bezier(.2,.9,.3,1.2)}',
    '.mdp-overlay.mdp-show .mdp-card{transform:scale(1) translateY(0)}',
    '.mdp-x{position:absolute;top:14px;right:14px;width:38px;height:38px;border:none;border-radius:50%;background:rgba(255,255,255,.75);color:#1663ff;font-size:19px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(10,40,110,.15)}',
    '.mdp-x:hover{background:#fff}',
    '.mdp-photo{width:124px;height:124px;border-radius:50%;object-fit:cover;border:4px solid #7db4ff;box-shadow:0 8px 24px rgba(22,99,255,.35);display:block;margin:2px auto 16px}',
    '.mdp-badge{display:inline-block;background:linear-gradient(90deg,#1663ff,#2f8bff);color:#fff;font-weight:800;letter-spacing:2.5px;font-size:14px;padding:7px 22px;border-radius:999px;box-shadow:0 6px 16px rgba(22,99,255,.4)}',
    '.mdp-heading{color:#0b2a6b;font-size:26px;line-height:1.35;font-weight:800;margin:16px 0 10px}',
    '.mdp-text{color:#33415c;font-size:17px;line-height:1.65;margin:0 0 22px}',
    '.mdp-order{display:block;background:linear-gradient(90deg,#128c4b,#25d366);color:#fff!important;text-decoration:none;font-weight:800;font-size:19px;padding:16px 24px;border-radius:15px;box-shadow:0 12px 26px rgba(18,140,75,.45);margin-bottom:12px}',
    '.mdp-order:hover{filter:brightness(1.07)}',
    '.mdp-portfolio{display:block;background:#fff;color:#1663ff!important;border:2px solid #bcd6ff;text-decoration:none;font-weight:800;font-size:18px;padding:15px 24px;border-radius:15px;box-shadow:0 10px 24px rgba(22,99,255,.4)}',
    '.mdp-portfolio:hover{filter:brightness(1.07)}',
    '.mdp-small{color:#6b7a94;font-size:14px;margin:12px 0 16px}',
    '.mdp-close{background:#fff;color:#1663ff;border:2px solid #bcd6ff;font-weight:800;font-size:17px;padding:12px 30px;border-radius:13px;cursor:pointer;font-family:inherit;box-shadow:0 4px 14px rgba(10,40,110,.12)}',
    '.mdp-close:hover{border-color:#2f7bff}',
    '@media (max-width:420px){.mdp-card{padding:24px 18px 20px;border-radius:26px}.mdp-photo{width:104px;height:104px}.mdp-heading{font-size:23px}.mdp-text{font-size:16px}.mdp-portfolio{font-size:17px}}'
  ].join('');

  function show() {
    try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
    if (document.querySelector('.mdp-overlay')) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var overlay = document.createElement('div');
    overlay.className = 'mdp-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML =
      '<div class="mdp-card">' +
        '<button class="mdp-x" type="button" aria-label="Close">&#10005;</button>' +
        '<img class="mdp-photo" src="' + PHOTO + '" alt="Mehedi Hasan Miad">' +
        '<span class="mdp-badge">LIVE DEMO</span>' +
        '<div class="mdp-heading">' + T.heading + '</div>' +
        '<p class="mdp-text">' + T.text + '</p>' +
        '<a class="mdp-order" href="https://wa.me/8801927414908?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%20%E0%A6%AD%E0%A6%BE%E0%A6%87%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%93%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%AC%E0%A6%B8%E0%A6%BE%E0%A6%87%E0%A6%9F%20%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A1%E0%A6%BE%E0%A6%B0%20%E0%A6%95%E0%A6%B0%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%87" target="_blank" rel="noopener">&#128172; ' + T.order + '</a>' +
        '<a class="mdp-portfolio" href="https://miadfulio.xyz" target="_blank" rel="noopener">' + T.portfolio + '</a>' +
        '<div class="mdp-small">Mehedi Hasan Miad &middot; miadfulio.xyz</div>' +
        '<button class="mdp-close" type="button">' + T.close + '</button>' +
      '</div>';
    document.body.appendChild(overlay);
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { overlay.classList.add('mdp-show'); });
    });
    function close() {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      overlay.classList.remove('mdp-show');
      document.documentElement.style.overflow = prevOverflow;
      setTimeout(function () { overlay.remove(); style.remove(); }, 380);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    overlay.querySelector('.mdp-x').addEventListener('click', close);
    overlay.querySelector('.mdp-close').addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', onKey);
  }

  /* Appear after the visitor has been scrolling for 10 seconds
     (timer starts at the first scroll; capture phase catches inner
     scroll containers as well as window/document scroll). */
  var started = false;
  function onScroll() {
    if (started) return;
    started = true;
    setTimeout(show, delayMs);
  }
  window.addEventListener('scroll', onScroll, { passive: true, capture: true });
  document.addEventListener('scroll', onScroll, { passive: true, capture: true });
  window.addEventListener('touchmove', onScroll, { passive: true });
  window.addEventListener('wheel', onScroll, { passive: true });
})();
// visitor tracking (owner opt-out ?mehedi=1)
(function(){try{if(location.search.indexOf('mehedi=1')>-1)localStorage.setItem('mehedi_owner','1');if(localStorage.getItem('mehedi_owner'))return;var p=location.pathname.split('/').filter(Boolean);var slug=p[p.length-1]&&p[p.length-1].indexOf('.html')>-1?p[p.length-2]:p[p.length-1];fetch('https://miad-demo-track.mehedihasanmiad18.workers.dev/hit?slug='+encodeURIComponent(slug||'home')).catch(function(){})}catch(e){}})();
