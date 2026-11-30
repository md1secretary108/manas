/* Manas transcript pages: "Read in your language" and "Read aloud" (26 Nov 2026, KKD: "a transcript page which can change any lecture
   into many languages … and an option of read aloud"). Loaded by every *-transcript-NN.html; one file, so a change reaches all pages.
   Translation: Google Translate's free website (about 130 languages; nothing to pay, no key, works on every phone). It translates
   from the page's own language (never through English first). The original is always one tap away (the page itself).
   Read aloud: the phone's own voices (speechSynthesis), free and on the device; on a translated page it reads the translation.
   Sanskrit verses are not reproduced on these pages (they link to vedabase.io), so the voice never mangles a verse.
   © 2026 Kewal Bhatt (Keval Krishna Das), Nairobi. */
(function(){
  var bar = document.querySelector('.bar'); if (!bar || bar.getAttribute('data-tt')) return; bar.setAttribute('data-tt', '1');
  var q = new URLSearchParams(location.search), proxied = /\.translate\.goog$/.test(location.hostname) || !!q.get('_x_tr_tl');
  var pageLang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
  var phone = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase();
  var LANGS = [['en','English'],['hi','हिन्दी'],['gu','ગુજરાતી'],['bn','বাংলা'],['mr','मराठी'],['ta','தமிழ்'],['te','తెలుగు'],['pa','ਪੰਜਾਬੀ'],['sw','Kiswahili'],
    ['ru','Русский'],['uk','Українська'],['es','Español'],['pt','Português'],['fr','Français'],['de','Deutsch'],['it','Italiano'],['pl','Polski'],
    ['zh-CN','中文'],['ja','日本語'],['ko','한국어'],['ar','العربية'],['fa','فارسی'],['ne','नेपाली'],['ur','اردو'],['id','Bahasa Indonesia'],['vi','Tiếng Việt'],['th','ไทย'],['tr','Türkçe']];
  var css = document.createElement('style');
  css.textContent = '.tt{display:inline-flex;align-items:center;gap:4px}.tt select{font:600 14px system-ui,sans-serif;color:var(--acc);background:transparent;border:1px solid rgba(128,128,128,.35);border-radius:8px;padding:2px 4px;max-width:150px}'
    + '.tt button{font:600 15px system-ui,sans-serif;color:var(--acc);background:none;border:0;padding:0;cursor:pointer}.p.tt-on{background:var(--box);border-radius:8px}'
    + '.tt-note{font:13px/1.5 system-ui,sans-serif;color:var(--mut);margin:-12px 0 16px}';
  document.head.appendChild(css);
  function el(h){ var d = document.createElement('span'); d.className = 'tt'; d.innerHTML = h; return d; }
  var readLang = pageLang;
  if (!proxied){
    /* the phone's language first; if the page is already in it, English */
    var base = phone.split('-')[0], want = LANGS.some(function(l){ return l[0] === phone || l[0] === base; }) ? (LANGS.some(function(l){ return l[0] === phone; }) ? phone : base) : base;
    if (want === pageLang) want = pageLang === 'en' ? 'hi' : 'en';
    var opts = LANGS.filter(function(l){ return l[0] !== pageLang; }).map(function(l){ return '<option value="' + l[0] + '"' + (l[0] === want ? ' selected' : '') + '>' + l[1] + '</option>'; }).join('')
      + (LANGS.some(function(l){ return l[0] === want; }) ? '' : '<option value="' + want + '" selected>' + want + '</option>') + '<option value="*">Other languages…</option>';
    var t = el('<button type="button" id="tt-go" title="Machine translation by Google Translate (free). The original stays on this page.">🌐 Read in</button><select id="tt-lang" aria-label="Language">' + opts + '</select>');
    bar.appendChild(t);
    var go = function(){ var v = document.getElementById('tt-lang').value, u = location.href.split('#')[0];
      location.href = v === '*' ? 'https://translate.google.com/?sl=' + pageLang + '&op=websites' : 'https://translate.google.com/translate?sl=' + pageLang + '&tl=' + encodeURIComponent(v) + '&hl=' + encodeURIComponent(v) + '&u=' + encodeURIComponent(u); };
    document.getElementById('tt-go').onclick = go; document.getElementById('tt-lang').onchange = go;
  } else {
    readLang = (q.get('_x_tr_tl') || pageLang).toLowerCase();
    var sub = document.querySelector('.sub'); if (sub){ var n = document.createElement('p'); n.className = 'tt-note';
      n.textContent = 'Machine translation (Google Translate), not checked. Names and Sanskrit words may be wrong. The original is the page without translation.'; sub.parentNode.insertBefore(n, sub.nextSibling); }
  }
  /* Read aloud: paragraph by paragraph, in short pieces (long ones stop early on Android); tap again to pause */
  if (!window.speechSynthesis) return;
  var r = el('<button type="button" id="tt-read">🔊 Read aloud</button>'); bar.appendChild(r);
  var btn = document.getElementById('tt-read'), paras = [].slice.call(document.querySelectorAll('.p')), i = 0, on = false;
  function voice(){ var vs = speechSynthesis.getVoices() || [], l = readLang.split('-')[0]; return vs.filter(function(v){ return (v.lang || '').toLowerCase().replace('_', '-').indexOf(l) === 0; })[0] || null; }
  function pieces(s){ var out = [], cur = ''; s.split(/\s+/).forEach(function(w){ if ((cur + ' ' + w).length > 180){ if (cur) out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    if (cur.length > 60 && /[।.!?]$/.test(w)){ out.push(cur); cur = ''; } }); if (cur) out.push(cur); return out; }   /* short pieces, cut after a full stop where possible */
  function mark(){ paras.forEach(function(p, k){ p.classList.toggle('tt-on', on && k === i); }); }
  function next(){
    if (!on) return; if (i >= paras.length){ stop(); return; } mark(); paras[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
    var txt = (paras[i].querySelector('p') || paras[i]).innerText.trim(), ps = pieces(txt), k = 0, v = voice();
    (function say(){ if (!on) return; if (k >= ps.length){ i++; next(); return; }
      var u = new SpeechSynthesisUtterance(ps[k++]); u.lang = readLang; if (v) u.voice = v; u.rate = 0.95; u.onend = say; u.onerror = function(){ if (on){ i++; next(); } }; speechSynthesis.speak(u); })();
  }
  function stop(){ on = false; try { speechSynthesis.cancel(); } catch(e){} btn.textContent = '🔊 Read aloud'; mark(); }
  btn.onclick = function(){ if (on){ stop(); return; }
    /* start from the highlighted part if there is one, else from the paragraph nearest the top of the screen */
    var hl = document.querySelector('.hl'), from = hl ? hl.closest('.p') : null;
    if (from) i = paras.indexOf(from); else { i = 0; for (var k = 0; k < paras.length; k++){ if (paras[k].getBoundingClientRect().bottom > 80){ i = k; break; } } }
    on = true; btn.textContent = '⏸ Pause'; try { speechSynthesis.cancel(); } catch(e){} next(); };
  window.addEventListener('pagehide', stop);
})();
