function plugin(hook, vm) {
  hook.doneEach(function () {
    var links = document.querySelectorAll('.markdown-section a');
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
        if (link.target !== '_blank') {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
      }
    });
  });
}

window.$docsify = window.$docsify || {};
window.$docsify.plugins = (window.$docsify.plugins || []).concat(plugin);
