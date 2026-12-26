(function(){
  "use strict";
  const KEY = 'hd_cookie_consent';
  const CATEGORIES = ['necessary','functional','analytics','marketing'];
  const DEFAULTS = { necessary:true, functional:false, analytics:false, marketing:false };

  function now(){ return new Date().toISOString(); }
  function getRaw(){ try{ return JSON.parse(localStorage.getItem(KEY)); } catch(e){ return null; } }
  function isValid(p){
    return p && typeof p === 'object' && !Array.isArray(p)
      && CATEGORIES.every(function(c){ return typeof p[c] === 'boolean'; })
      && p.necessary === true;
  }
  function get(){ var p = getRaw(); return isValid(p) ? p : null; }
  function set(v){
    var next = Object.assign({}, DEFAULTS, v, { timestamp: now() });
    localStorage.setItem(KEY, JSON.stringify(next));
    apply();
    return next;
  }
  function allowed(category){ var p = get(); return !!(p && p[category]); }

  var RES = {
    listeners: [],
    functional: false,
    leaflet: { loaded: false, loading: false, promise: null, css: null, script: null, map: null }
  };

  function onChange(fn){
    if (typeof fn === 'function') RES.listeners.push(fn);
  }
  function emit(){
    var p = get();
    RES.functional = !!(p && p.functional);
    for (var i = 0; i < RES.listeners.length; i++){
      try{ RES.listeners[i](p); } catch(e){}
    }
  }
  function apply(){ emit(); }

  function loadLeaflet(){
    if (!allowed('functional')) return Promise.reject(new Error('Functional consent not granted'));
    if (RES.leaflet.loaded) return Promise.resolve(window.L);
    if (RES.leaflet.loading) return RES.leaflet.promise;
    RES.leaflet.loading = true;
    RES.leaflet.promise = new Promise(function(resolve, reject){
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      css.crossorigin = '';
      if (document.head) document.head.appendChild(css);
      RES.leaflet.css = css;
      var script = document.createElement('script');
      script.crossorigin = '';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = function(){
        RES.leaflet.loaded = true;
        RES.leaflet.loading = false;
        resolve(window.L);
      };
      script.onerror = function(err){
        RES.leaflet.loading = false;
        reject(err);
      };
      if (document.head) document.head.appendChild(script);
      RES.leaflet.script = script;
    });
    return RES.leaflet.promise;
  }

  function releaseLeaflet(){
    if (RES.leaflet.map){
      try{ RES.leaflet.map.remove(); } catch(e){}
      RES.leaflet.map = null;
    }
    RES.leaflet.loaded = false;
    RES.leaflet.loading = false;
    RES.leaflet.promise = null;
    if (RES.leaflet.css && RES.leaflet.css.parentNode){
      RES.leaflet.css.parentNode.removeChild(RES.leaflet.css);
      RES.leaflet.css = null;
    }
    if (RES.leaflet.script && RES.leaflet.script.parentNode){
      RES.leaflet.script.parentNode.removeChild(RES.leaflet.script);
      RES.leaflet.script = null;
    }
  }

  function panel(){
    if (document.getElementById('hdCookiePanel')) return;
    var d = document.createElement('div');
    d.id = 'hdCookiePanel';
    d.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:none;align-items:center;justify-content:center;';
    d.innerHTML = '<div style="background:#fff;padding:24px;max-width:480px;width:90%;border-radius:8px;"><h2>Cookie Preferences</h2><label><input type="checkbox" checked disabled> Strictly Necessary</label><br><label><input type="checkbox" id="hdFunc"> Functional / External Services</label><br><label><input type="checkbox" id="hdAnal"> Analytics</label><br><label><input type="checkbox" id="hdMark"> Marketing</label><br><div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;"><button id="hdAccept">Accept All</button><button id="hdReject">Reject Non-Essential</button><button id="hdSave">Save Preferences</button><button id="hdCancel">Cancel</button></div></div>';
    document.body.appendChild(d);
    document.getElementById('hdAccept').onclick = function(){ set({ necessary:true, functional:true, analytics:true, marketing:true }); d.style.display = 'none'; };
    document.getElementById('hdReject').onclick = function(){ set({ necessary:true, functional:false, analytics:false, marketing:false }); d.style.display = 'none'; };
    document.getElementById('hdSave').onclick = function(){ set({ necessary:true, functional:document.getElementById('hdFunc').checked, analytics:document.getElementById('hdAnal').checked, marketing:document.getElementById('hdMark').checked }); d.style.display = 'none'; };
    document.getElementById('hdCancel').onclick = function(){ d.style.display = 'none'; };
  }

  window.hdCookie = {
    get: get,
    set: set,
    allowed: allowed,
    open: function(){ panel(); var el = document.getElementById('hdCookiePanel'); if (el) el.style.display = 'flex'; },
    onChange: onChange,
    apply: apply,
    resources: { loadLeaflet: loadLeaflet, releaseLeaflet: releaseLeaflet }
  };

  window.acceptCookies = function(){
    set({ necessary:true, functional:true, analytics:true, marketing:true });
    var b = document.getElementById('cookieBanner'); if (b) b.classList.remove('show');
  };
  window.declineCookies = function(){
    set({ necessary:true, functional:false, analytics:false, marketing:false });
    var b = document.getElementById('cookieBanner'); if (b) b.classList.remove('show');
  };

  document.addEventListener('DOMContentLoaded', function(){
    panel();
    var p = get();
    if (!p){
      var b = document.getElementById('cookieBanner');
      if (b) b.classList.add('show');
    }
    apply();
  });
})();
