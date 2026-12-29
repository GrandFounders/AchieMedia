/* Light or dark only changes when the visitor taps the button. */
(function () {
  'use strict';
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('str84-theme'); } catch (e) {}
  root.dataset.theme = saved === 'dark' ? 'dark' : 'light';

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.theme-toggle')) return;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('str84-theme', root.dataset.theme); } catch (err) {}
  });
})();
