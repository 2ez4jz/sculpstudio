// Previously shared homepage links used fragments to select a page.
(function () {
  'use strict';
  function resolveOldLink() {
    if (!location.hash) return;
    var parts = location.hash.slice(1).split('?');
    var key = parts[0];
    var pages = ['home', 'bridal', 'occasions', 'portfolio', 'artist-portfolios', 'team', 'about', 'book', 'enquiry-sent'];
    var options = new URLSearchParams(parts[1]);
    if (key === 'occasion-styling') {
      key = 'occasions';
      options.set('section', 'occasion-styling');
    }
    if (!pages.includes(key)) return;
    var path = key === 'home' ? '/' : '/' + key + '/';
    if (key === 'artist-portfolios') {
      path = '/artists/';
      var section = options.get('section') || '';
      var match = /^artist-(angelina|elaine|emily|michelle|giselle|mira|miranda|yuki)$/.exec(section);
      if (match) {
        path += match[1] + '/';
        options.delete('section');
      }
    }
    var destination = new URL(path, location.origin);
    destination.search = location.search;
    options.forEach(function (value, name) { destination.searchParams.set(name, value); });
    location.replace(destination.href);
  }
  resolveOldLink();
  window.addEventListener('hashchange', resolveOldLink);
})();
