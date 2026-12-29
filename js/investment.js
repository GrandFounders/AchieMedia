/* Home page Investment section: one set of cards per event type. */
(function () {
  'use strict';
  var categories = window.PRICING.categories;
  var events = document.getElementById('investEvents');
  var tiers = document.getElementById('investTiers');
  var pills = document.getElementById('investPills');
  var NAMES = ['One operator', 'Two operators', 'Three operators'];
  var ABOUT = ['One camera operator for your occasion.', 'Two angles on the moments that matter.', 'Three camera operators for larger occasions.'];

  var kinds = document.getElementById('investKinds');
  var note = document.getElementById('investNote');
  var current = 'Wedding', kind = 'Video';
  var PHOTO_ABOUT = ['One photographer for your occasion.', 'Two photographers, so nothing is missed.', 'Three photographers for larger occasions.'];

  function make(tag, text, cls) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }

  function show(name) {
    current = name;
    var category = categories[name], photo = kind === 'Photos';
    kinds.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === kind)); });
    note.textContent = photo ? 'These prices are for photos on their own. Book video and your photos are included at no extra charge.' : 'Every video price includes your photos.';
    events.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.textContent === name)); });
    tiers.textContent = '';
    (photo ? category.photographers : category.operators).forEach(function (operator, i) {
      var card = make('article', '', i === 1 ? 'featured' : '');
      card.append(make('span', '0' + (i + 1), 'num'), make('h3', photo ? NAMES[i].replace('operator', 'photographer') : NAMES[i]));
      if (i === 1) card.append(make('p', 'Recommended', 'tag'));
      var price = operator.price === null ? 'Price on enquiry' : '\u00a3' + operator.price.toLocaleString('en-GB');
      card.append(make('p', price, operator.price === null ? 'price ask' : 'price'), make('p', (photo ? PHOTO_ABOUT : ABOUT)[i]), make('p', photo ? 'Edited photos of your occasion.' : 'Photos included.'));
      var link = make('a', 'Choose', i === 1 ? 'button gold' : 'button');
      link.href = 'start-project.html?event=' + category.slug;
      card.append(link);
      tiers.append(card);
    });
    pills.textContent = '';
    if (photo) return;
    category.films.concat(category.extras).forEach(function (item) { pills.append(make('li', item.label)); });
  }

  Object.keys(categories).forEach(function (name) {
    var button = make('button', name);
    button.type = 'button';
    button.addEventListener('click', function () { show(name); });
    events.append(button);
  });
  ['Video', 'Photos'].forEach(function (label) {
    var button = make('button', label);
    button.type = 'button';
    button.addEventListener('click', function () { kind = label; show(current); });
    kinds.append(button);
  });
  show(current);
})();
