/* ==========================================================================
   Video player — one small interface over Wistia (the demo video host) so
   modules never talk to the vendor API directly.

   mountVideo(el, { id, poster, title }) → player
     player.play() · pause() · seek(seconds) · time() · onTime(fn) · onEnd(fn) · destroy()
   With no Wistia ID it renders the poster and a "coming soon" note, and the
   methods do nothing, so pages still work before the videos are uploaded.
   Wistia's script (CONFIG.demo.wistiaScript) loads once, on first use.
   ========================================================================== */

import { CONFIG } from '../config.js';

var loading = null;
function loadWistia() {
  if (window.Wistia && window.Wistia.api) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise(function (res, rej) {
    var s = document.createElement('script');
    s.src = CONFIG.demo.wistiaScript; s.async = true;
    s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
  return loading;
}

export function mountVideo(el, opts) {
  var timeFns = [], endFns = [], api = null, queued = null, dead = false;
  el.innerHTML = '';
  var player = {
    play: function () { if (api) api.play(); else queued = queued || {}; if (queued) queued.play = true; },
    pause: function () { if (api) api.pause(); },
    seek: function (t) { if (api) api.time(t); else { queued = queued || {}; queued.t = t; } },
    time: function () { return api ? api.time() : 0; },
    onTime: function (fn) { timeFns.push(fn); },
    onEnd: function (fn) { endFns.push(fn); },
    ready: !!opts.id,
    destroy: function () { dead = true; if (api) { try { api.remove(); } catch (e) {} } el.innerHTML = ''; }
  };
  if (!opts.id) {
    el.innerHTML = '<div class="c-video-player__empty">' +
      (opts.poster ? '<img class="c-video-player__poster" src="' + opts.poster + '" alt="">' : '') +
      '<p class="c-video-player__soon t-ui">Video coming soon</p></div>';
    return player;
  }
  var box = document.createElement('div');
  box.className = 'c-video-player__embed wistia_embed wistia_async_' + opts.id + ' videoFoam=true playerColor=37845e';
  el.appendChild(box);
  loadWistia().then(function () {
    window._wq = window._wq || [];
    window._wq.push({ id: opts.id, onReady: function (v) {
      if (dead) { v.remove(); return; }
      api = v;
      v.bind('timechange', function (t) { timeFns.forEach(function (f) { f(t); }); });
      v.bind('end', function () { endFns.forEach(function (f) { f(); }); });
      if (queued) { if (queued.t) v.time(queued.t); if (queued.play) v.play(); queued = null; }
    } });
  }).catch(function () {
    el.innerHTML = '<div class="c-video-player__empty"><p class="c-video-player__soon t-ui">The video couldn’t load. Please try again later.</p></div>';
  });
  return player;
}
