// Géosons : menu mobile et filtres des Collec'sons
(function () {
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('side-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Animation d'accueil : à l'arrêt si l'utilisateur préfère réduire les animations
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) { v.pause(); v.removeAttribute('autoplay'); });
  }

  // Images de l'ancien site non retrouvées : on les masque proprement
  // (la référence reste dans le Markdown ; déposer le fichier suffit à la faire réapparaître)
  function hide(img) {
    var holder = img.closest('figure, p') || img;
    if (holder.tagName === 'P' && holder.textContent.trim() !== '') holder = img;
    holder.style.display = 'none';
  }
  document.querySelectorAll('main img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) hide(img);
    else img.addEventListener('error', function () { hide(img); });
  });

  // Filtres par lieu / contributeur sur la page Collec'sons
  var filters = document.querySelectorAll('[data-filter]');
  if (filters.length) {
    var cards = document.querySelectorAll('.cards .card[data-tags]');
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        var value = f.getAttribute('data-filter');
        filters.forEach(function (o) { o.setAttribute('aria-pressed', o === f ? 'true' : 'false'); });
        cards.forEach(function (c) {
          var tags = c.getAttribute('data-tags').split('|');
          c.hidden = value !== '*' && tags.indexOf(value) === -1;
        });
      });
    });
  }
})();
