/* ==========================================================================
   DEMO — Platform videos pop-up player (/see-a-demo/library, Ramp pattern)
   Any element with data-creb-video="<key>" opens that video in a pop-up with
   chapters and an "Up next" button. Keys: full, onboarding, invest, withdraw
   (Wistia IDs in CONFIG.demo.videos as lib_<key>).

   Markup (Webflow): buttons/links carrying data-creb-video. The pop-up is
   built here. Styles: styles/demo.css (.c-vmodal).
   Analytics: dataLayer video_open / video_complete.
   ========================================================================== */

import { CONFIG } from '../../config.js';
import { mountVideo } from '../../utils/video.js';

var CLOCK = '<svg class="c-clock" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 4.75V8l2.25 1.5"/></svg>';
// Chapter starts (seconds) from the video build (vid/compose.py meta.json).
var VIDEOS = {
  full: { title: 'The full walkthrough', part: 'Start here', len: '4:28', next: null, chapters: [["Intro", 0], ["Onboarding", 5.4], ["Create your account", 16.94], ["Verify your identity", 37.88], ["Link your bank", 80.7], ["Invest", 129.8], ["Your dashboard", 138.75], ["Buy bonds", 164.12], ["Withdraw", 216.05], ["Start a withdrawal", 226.44], ["Choose an amount", 237.7], ["Confirm and done", 249.65]] },
  onboarding: { title: 'Onboarding', part: 'Part 1 of 3', len: '2:07', next: 'invest', chapters: [["Intro", 0], ["Create your account", 13.74], ["Verify your identity", 34.68], ["Link your bank", 77.5]] },
  invest: { title: 'Invest', part: 'Part 2 of 3', len: '1:28', next: 'withdraw', chapters: [["Intro", 0], ["Your dashboard", 11.15], ["Buy bonds", 36.52]] },
  withdraw: { title: 'Withdraw', part: 'Part 3 of 3', len: '0:54', next: null, chapters: [["Intro", 0], ["Start a withdrawal", 12.59], ["Choose an amount", 23.84], ["Confirm and done", 35.8]] }
};

function dl(d) { (window.dataLayer = window.dataLayer || []).push(d); }
function fmt(t) { return Math.floor(t / 60) + ':' + ('0' + Math.floor(t % 60)).slice(-2); }

export function initVideoLibrary() {
  if (!document.querySelector('[data-creb-video]')) return;
  var modal = document.createElement('div');
  modal.className = 'c-vmodal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'vm-title');
  modal.innerHTML =
    '<div class="c-vmodal__card">' +
      '<div class="c-vmodal__top"><div><p class="t-body-sm u-color-tertiary c-timemeta c-vm__meta"></p><h2 class="t-h5 u-color-primary" id="vm-title"></h2></div>' +
      '<button type="button" class="c-vmodal__close" aria-label="Close video"><svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button></div>' +
      '<div class="c-vmodal__stage c-video-player"></div>' +
      '<div class="c-vmodal__chapters"></div>' +
      '<div class="c-vmodal__foot"><p>Sample data only. No real accounts or money. Rates, amounts and dates are for illustration.</p>' +
      '<button type="button" class="c-button is-sm c-vm__next" hidden></button></div>' +
    '</div>';
  document.body.appendChild(modal);
  var stage = modal.querySelector('.c-vmodal__stage'), chapters = modal.querySelector('.c-vmodal__chapters');
  var title = modal.querySelector('#vm-title'), meta = modal.querySelector('.c-vm__meta'), next = modal.querySelector('.c-vm__next');
  var player = null, cur = null, lastFocus = null;

  function mark(t) {
    var b = chapters.querySelectorAll('button'), c = 0;
    b.forEach(function (x, k) { if (t >= +x.getAttribute('data-t')) c = k; });
    b.forEach(function (x, k) { x.classList.toggle('is-active', k === c); });
  }
  function load(key) {
    var v = VIDEOS[key]; if (!v) return;
    cur = key;
    title.textContent = v.title;
    meta.innerHTML = v.part + '<span aria-hidden="true">·</span>' + CLOCK + v.len;
    chapters.innerHTML = v.chapters.map(function (c) {
      return '<button type="button" class="c-vmodal__chapter" data-t="' + c[1] + '"><time>' + fmt(c[1]) + '</time>' + c[0] + '</button>';
    }).join('');
    chapters.hidden = !v.chapters.length;
    next.hidden = !v.next;
    if (v.next) { next.setAttribute('data-creb-video', v.next); next.textContent = 'Next: ' + VIDEOS[v.next].title; }
    if (player) player.destroy();
    var trigger = document.querySelector('[data-creb-video="' + key + '"] img');
    player = mountVideo(stage, { id: CONFIG.demo.videos['lib_' + key], poster: trigger ? trigger.currentSrc || trigger.src : '' });
    player.onTime(mark);
    player.onEnd(function () { dl({ event: 'video_complete', video_name: key }); });
    player.play();
    mark(0);
    dl({ event: 'video_open', video_name: key });
  }
  function open(key) {
    lastFocus = document.activeElement;
    load(key);
    modal.hidden = false;
    requestAnimationFrame(function () { modal.classList.add('is-shown'); });
    document.documentElement.style.overflow = 'hidden';
    modal.querySelector('.c-vmodal__close').focus({ preventScroll: true });
  }
  function close() {
    if (player) { player.destroy(); player = null; }
    modal.classList.remove('is-shown'); modal.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-creb-video]');
    if (p) { e.preventDefault(); var k = p.getAttribute('data-creb-video'); if (modal.hidden) open(k); else load(k); return; }
    if (modal.hidden) return;
    var ch = e.target.closest('.c-vmodal__chapter');
    if (ch && player) { player.seek(+ch.getAttribute('data-t')); player.play(); return; }
    if (e.target.closest('.c-vmodal__close') || e.target === modal) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
}
