(function () {
  'use strict';

  var form = document.getElementById('enquiry');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(e.target);
    var body = [
      'Name: ' + data.get('name'),
      'Occasion: ' + data.get('occasion'),
      'Email: ' + data.get('email'),
      'Date: ' + data.get('date'),
      'Venue: ' + data.get('venue'),
      '',
      data.get('message')
    ].join('\n');
    location.href = 'mailto:info@str84wrd.com?subject=' + encodeURIComponent(data.get('occasion') + ' enquiry') + '&body=' + encodeURIComponent(body);
  });

  var header = document.querySelector('.site-header');
  function shade() { header.classList.toggle('solid', document.body.classList.contains('inner') || window.scrollY > 40); }
  window.addEventListener('scroll', shade, { passive: true });

  var links = [].slice.call(header.querySelectorAll('nav a'));
  function mark() {
    var current = links[0], nearest = -Infinity;
    links.forEach(function (link) {
      var id = link.getAttribute('href');
      var section = id.charAt(0) === '#' && id !== '#top' && document.querySelector(id);
      if (!section) return;
      var top = section.getBoundingClientRect().top;
      if (top < window.innerHeight / 2 && top > nearest) { nearest = top; current = link; }
    });
    if (document.body.classList.contains('inner')) return;
    links.forEach(function (link) { link.classList.toggle('current', link === current); });
  }
  window.addEventListener('scroll', mark, { passive: true });
  shade();

  document.querySelectorAll('.player').forEach(function (player) {
    var video = player.querySelector('video'), button = player.querySelector('.play');
    button.addEventListener('click', function () {
      video.controls = true;
      video.play();
    });
    video.addEventListener('play', function () { button.hidden = true; });
  });

  var toggle = document.getElementById('menuToggle');
  var drawer = document.getElementById('mobileDrawer');
  var overlay = document.getElementById('mobileOverlay');
  function setMenu(open) {
    [toggle, drawer, overlay].forEach(function (el) { el.classList.toggle('open', open); });
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(!drawer.classList.contains('open')); });
  overlay.addEventListener('click', function () { setMenu(false); });
  drawer.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
})();
