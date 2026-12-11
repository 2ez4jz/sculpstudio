(function () {
  'use strict';
  var params = new URLSearchParams(location.search);
  var referrer = document.referrer;
  var tags = {};
  var external = referrer && new URL(referrer).origin !== location.origin;
  try {
    tags = JSON.parse(sessionStorage.getItem('sculp_campaign') || '{}') || {};
    if (external || !referrer) sessionStorage.setItem('sculp_referrer', referrer);
    else referrer = sessionStorage.getItem('sculp_referrer') || '';
  } catch (e) { /* Session storage may be unavailable. */ }
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (key) {
    var value = params.get(key);
    if (value) tags[key] = value.slice(0, 120);
  });
  try { sessionStorage.setItem('sculp_campaign', JSON.stringify(tags)); } catch (e) {}
  window.sculpCampaign = {tags: tags, referrer: referrer};
})();
