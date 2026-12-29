/* Albums and keepsakes: one entry per detail page. No prices or supplier names here. */
(function () {
  'use strict';

  var LINEN = 'Taupe, Nude, Oatmeal, Cream, Sage, Tan, Navy, Steel blue, Sky blue, Teal, Chocolate, Black, Pink, Sugarplum, Ruby, Silver grey, Slate, Charcoal, Off white, Wheat, White mint, Forest green, Walnut, Stone blue';
  var LEATHER = 'Classic: black, white, red, dark grey, coffee, brown, khaki, navy, dark red, baby blue, tight pink, royal blue. Oil wax: brown, black. Antique: black, cream, wine, grey, ecru, brown, stone, apricot. Metallic and dazzling: gold, rose gold, silver, red, pink, purple, bronze, blue, rusty, green';
  var IMPRINT = 'Names or a logo in gold, rose gold, silver, black, white or blind indentation, on the front or back';
  var ALBUM = [
    ['Sizes', 'Square 8x8 to 15x15 inches. Portrait and landscape 8x10 to 12x18 inches'],
    ['Pages', 'From 20 pages (10 spreads), added two pages at a time'],
    ['Paper', 'Matt, art print or glossy, on thick or thin pages'],
    ['Design', 'Flush mount layout, with a design for you to check before printing']
  ];
  function album(first) { return first.concat(ALBUM); }

  var ITEMS = [
    { id: 'leather', name: 'Leather', kind: 'Album', intro: 'A classic cover that wears well and gets handled for years.',
      rows: album([['Colours', LEATHER], ['Personalising', IMPRINT], ['Options', 'A cut-out photo window and a translucent title page']]) },
    { id: 'glass', name: 'Glass', kind: 'Album', intro: 'Your favourite photograph under a glossy glass front.',
      rows: album([['Spine and back', 'Leather. ' + LEATHER], ['Personalising', IMPRINT]]) },
    { id: 'acrylic', name: 'Acrylic', kind: 'Album', intro: 'A clear, bright front that makes the cover photograph stand out.',
      rows: album([['Spine and back', 'Leather, in a choice of colours']]) },
    { id: 'linen', name: 'Linen', kind: 'Album', intro: 'Soft woven fabric with a quiet, natural feel.',
      rows: album([['Colours', LINEN], ['Personalising', IMPRINT]]) },
    { id: 'photo', name: 'Photo', kind: 'Album', intro: 'One of your wedding pictures printed across the whole cover.',
      rows: album([['Cover', 'Full printed photograph']]) },
    { id: 'velvet', name: 'Velvet', kind: 'Album', intro: 'A plush cover that feels special in the hands.',
      rows: album([['Colours', 'Black, Cream, Tan, Brown, Mint green, Forest green, Light blue, Navy blue, Light grey, Taro purple, Rose cheek, Wine red'], ['Personalising', 'Names or a logo in black or blind indentation']]) },
    { id: 'half', name: 'Half photo', kind: 'Album', intro: 'Half photograph, half leather or linen.',
      rows: album([['Cover', 'Leather and photo, or linen and photo'], ['Linen colours', LINEN], ['Leather colours', LEATHER], ['Personalising', IMPRINT]]) },
    { id: 'window', name: 'Acrylic window', kind: 'Album', intro: 'A framed photograph set into a leather cover.',
      rows: album([['Colours', LEATHER], ['Personalising', IMPRINT]]) },
    { id: 'gift-set', name: 'Gift set', kind: 'Set', intro: 'A large album, a smaller one and space for a USB, boxed together.',
      rows: [['Includes', 'Hardcover A4 album, A6 album and a presentation box with USB space'], ['Good for', 'A copy for you and a smaller one for parents'], ['Personalising', 'A logo or names can be added']] },
    { id: 'photo-box', name: 'Photo box', kind: 'Box', intro: 'A keepsake box for your printed photographs.',
      rows: [['Materials', 'Cardboard with linen or velvet, tied with satin ribbon'], ['Holds', 'Loose prints, with styles that also take a USB stick'], ['Personalising', 'Names or a logo on the lid']] },
    { id: 'usb-box', name: 'USB box', kind: 'Box', intro: 'A small fitted box so your film is presented properly.',
      rows: [['Materials', 'Cardboard with linen, tied with satin ribbon'], ['Holds', 'One USB stick in a fitted insert'], ['Styles', 'Some have a window or frame for a photograph'], ['Personalising', 'Names or a logo on the lid']] },
    { id: 'folio', name: 'Folio box', kind: 'Box', intro: 'A folding presentation folder for prints and a USB.',
      rows: [['Print sizes', '4x6, 5x7 and 6x8 inches'], ['Holds', 'Prints and a USB stick'], ['Good for', 'Gifts for parents and the wedding party']] },
    { id: 'crystal-usb', name: 'Crystal USB', kind: 'USB', intro: 'Your films on a clear crystal USB 3.0 stick.',
      rows: [['Cap colours', 'Silver, gold, rose gold or black'], ['Sizes', '8GB, 16GB, 32GB, 64GB or 128GB'], ['Personalising', 'Logo in black or laser-engraved white']] },
    { id: 'wooden-usb', name: 'Wooden USB', kind: 'USB', intro: 'Your films on a warm wooden USB 3.0 stick.',
      rows: [['Sizes', '8GB, 16GB, 32GB, 64GB or 128GB'], ['Personalising', 'Logo in black or laser-engraved white']] }
  ];

  var id = new URLSearchParams(location.search).get('type');
  var index = 0;
  ITEMS.forEach(function (item, i) { if (item.id === id) index = i; });
  var item = ITEMS[index];
  function el(x) { return document.getElementById(x); }

  document.title = item.name + ' ' + item.kind.toLowerCase() + ' | AchieMedia';
  el('itemKind').textContent = item.kind;
  el('itemName').textContent = item.name;
  el('itemIntro').textContent = item.intro;
  el('itemImage').src = 'assets/covers/' + item.id + '.jpg';
  el('itemImage').alt = item.name + ' ' + item.kind.toLowerCase();
  /* Three views of each item: <id>.jpg, <id>-2.jpg and <id>-3.jpg. */
  ['', '-2', '-3'].forEach(function (suffix, n) {
    var button = document.createElement('button'), img = document.createElement('img');
    button.type = 'button';
    button.setAttribute('aria-label', 'Show view ' + (n + 1));
    button.setAttribute('aria-pressed', String(n === 0));
    img.src = 'assets/covers/' + item.id + suffix + '.jpg';
    img.alt = '';
    img.onerror = function () { button.remove(); };
    button.append(img);
    button.addEventListener('click', function () {
      el('itemImage').src = img.src;
      el('itemThumbs').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
    });
    el('itemThumbs').append(button);
  });
  item.rows.forEach(function (row) {
    var dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = row[0];
    dd.textContent = row[1];
    el('itemRows').append(dt, dd);
  });
  el('itemChoose').href = 'start-project.html?event=wedding&cover=' + item.id;

  [['itemPrev', -1], ['itemNext', 1]].forEach(function (pair) {
    var other = ITEMS[(index + pair[1] + ITEMS.length) % ITEMS.length];
    var link = el(pair[0]);
    link.href = 'album.html?type=' + other.id;
    link.textContent = pair[1] < 0 ? '← ' + other.name : other.name + ' →';
  });
})();
