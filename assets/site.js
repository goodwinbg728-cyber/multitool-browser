(function () {
  var links = document.querySelectorAll('a[download]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function () {
      this.setAttribute('data-clicked', 'true');
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: 'download-click', title: 'Клик «Скачать»', event: true });
      }
    });
  }

  var faq = document.querySelectorAll('.faq details');
  for (var j = 0; j < faq.length; j++) {
    faq[j].addEventListener('toggle', function () {
      if (!this.open) return;
      for (var k = 0; k < faq.length; k++) {
        if (faq[k] !== this) faq[k].open = false;
      }
    });
  }
})();
