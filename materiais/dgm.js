/* Materiais DGM · monta o botão do diagnóstico gratuito com o WhatsApp ou a agenda do painel */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbxUjzBid13RlUipSQjLCLxAPFlhiowGz-ZummpuHcYZ0KdnOWniQ3xsS5LJRzD0Nc8_/exec';
  function montar(cfg) {
    var tema = document.body.getAttribute('data-material') || 'um material da DGM';
    document.querySelectorAll('[data-cta]').forEach(function (b) {
      var extra = b.getAttribute('data-texto') || '';
      var txt = 'Oi, Carlos! Vi o material "' + tema + '" e quero o diagnóstico gratuito da minha conta.' + (extra ? ' ' + extra : '');
      var alt = b.parentNode.querySelector('.alt');
      if (cfg && cfg.whatsapp) { b.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(txt); b.classList.remove('hidden'); if (alt) alt.classList.add('hidden'); }
      else if (cfg && cfg.agenda && /^https:\/\//.test(cfg.agenda)) { b.href = cfg.agenda; b.textContent = 'Escolher um horário'; b.classList.remove('hidden'); if (alt) alt.classList.add('hidden'); }
    });
  }
  window.DGM = { montar: montar, cfg: null };
  try {
    fetch(API + '?acao=config').then(function (r) { return r.json(); }).then(function (c) { window.DGM.cfg = c; montar(c); }).catch(function () {});
  } catch (e) {}
})();
