/* Investment for each event type. Used by the home page and the Start Project picker. */
(function () {
  'use strict';

  /* Prices in pounds, listed as [1, 2, 3 camera operators], then [1, 2, 3 photographers]. null shows "Price on enquiry".
     ALL FIGURES ARE PLACEHOLDERS: change them to yours (wedding ones are Confetti & Silk's). */
  var INVESTMENT = {
    'Wedding': category('wedding', [1295, 1995, 3795], [795, 1195, 1795],
      ['5-minute cinematic highlight', 'Ceremony and speeches in full', '15-20 minute highlight film', '1-hour documentary', 'All raw footage'],
      ['Drone footage', '1-minute film', 'Guest messages', 'Express delivery', 'Content creator']),
    'Funerals': category('funerals', [595, 995, 1495], [295, 495, 795],
      ['Full service', 'Tributes and eulogies', 'Graveside or committal', 'Highlight film', 'All raw footage'],
      ['Live stream for family abroad', 'Photo slideshow tribute', 'Drone footage', 'Express delivery']),
    'Corporate': category('corporate', [795, 1395, 2195], [395, 695, 1095],
      ['Event highlight film', 'Talks and presentations in full', 'Interviews', 'Promotional film', 'All raw footage'],
      ['Social media clips', 'Captions', 'Drone footage', 'Express delivery']),
    'Private Party': category('private-party', [495, 895, 1395], [250, 450, 695],
      ['Highlight film', 'Speeches in full', 'Full celebration', 'All raw footage'],
      ['1-minute film', 'Guest messages', 'Drone footage', 'Express delivery']),
    'Christening': category('christening', [395, 695, 1095], [195, 395, 595],
      ['Ceremony in full', 'Highlight film', 'Reception coverage', 'All raw footage'],
      ['1-minute film', 'Guest messages', 'Express delivery']),
    'Other': category('other', [495, 895, 1395], [250, 450, 695],
      ['Highlight film', 'Full event', 'All raw footage'],
      ['Interviews', 'Social media clips', 'Drone footage', 'Express delivery'])
  };

  /* Photo prices apply only when photos are booked on their own: with video they are included. */
  function category(slug, prices, photoPrices, films, extras) {
    function list(names) { return names.map(function (n) { return { id: n, label: n, price: null }; }); }
    return {
      slug: slug,
      operators: prices.map(function (price, i) { return { id: i + 1, label: (i + 1) + ' operator' + (i ? 's' : ''), price: price }; }),
      photographers: photoPrices.map(function (price, i) { return { id: i + 1, label: (i + 1) + ' photographer' + (i ? 's' : ''), price: price }; }),
      films: list(films),
      extras: list(extras)
    };
  }

  /**
   * Work out the price of a package.
   * @param {{price:number}} operator  the chosen operator option
   * @param {Array<{id:string, price:?number}>} films   ticked films
   * @param {Array<{id:string, price:?number}>} extras  ticked extras
   * @returns {?number} total in pounds, or null to show "Price on enquiry"
   */
  function calculatePrice(operator, films, extras) {
    // TODO(human): decide how films and extras change the price.
    return null;
  }

  window.PRICING = { categories: INVESTMENT, calculate: calculatePrice };
})();
