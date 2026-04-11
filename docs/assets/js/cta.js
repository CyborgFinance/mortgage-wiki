(function () {
  'use strict';

  function handleInlineCTAs() {
    var forms = document.querySelectorAll('.cta-form form');
    forms.forEach(function (form) {
      if (form.dataset.ctaBound) return;
      form.dataset.ctaBound = 'true';

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var container = form.closest('.cta-form');
        var name = form.querySelector('input[name="name"]');
        var nameVal = name ? name.value : 'there';
        container.innerHTML =
          '<div style="text-align:center;padding:20px;">' +
          '<h4>Thank you, ' + escapeHtml(nameVal) + '!</h4>' +
          '<p>We\'ll be in touch within 24 hours.</p>' +
          '</div>';
      });
    });
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  function init() {
    handleInlineCTAs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  var done = false;
  function onRouteChange() {
    if (done) return;
    done = true;
    setTimeout(function () {
      done = false;
      init();
    }, 300);
  }

  window.addEventListener('hashchange', onRouteChange);
})();
