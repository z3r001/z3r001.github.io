/*!
 * site.js — z3r001.github.io (project hub). Theme button only.
 * No analytics on the hub, so no consent banner either: nothing here to consent to.
 * The pre-paint half of the theme lives inline in <head>, pinned in the CSP by its sha256.
 * "pfs-theme" is shared with Phantom Flipper Suite (same origin): pick dark once, get dark everywhere.
 */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  var RO = (root.getAttribute('lang') || '').toLowerCase().indexOf('ro') === 0;
  var LABEL = RO ? { dark: 'întunecată', light: 'luminoasă' } : { dark: 'dark', light: 'light' };
  var KEY = 'pfs-theme';

  function effective() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return w.matchMedia && w.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function paint() {
    var s = d.querySelectorAll('.theme-toggle .theme-state');
    for (var i = 0; i < s.length; i++) s[i].textContent = ': ' + LABEL[effective()];
  }
  function boot() {
    var b = d.querySelectorAll('.theme-toggle');
    for (var i = 0; i < b.length; i++) {
      b[i].addEventListener('click', function () {
        var next = effective() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { w.localStorage.setItem(KEY, next); } catch (e) { /* storage blocked: lasts this page */ }
        paint();
      });
    }
    if (w.matchMedia) {
      var mq = w.matchMedia('(prefers-color-scheme: dark)');
      var on = function () { var s = null; try { s = w.localStorage.getItem(KEY); } catch (e) {} if (!s) paint(); };
      if (mq.addEventListener) mq.addEventListener('change', on); else if (mq.addListener) mq.addListener(on);
    }
    paint();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', boot); else boot();
})();
