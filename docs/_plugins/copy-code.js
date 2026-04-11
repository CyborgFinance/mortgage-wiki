function plugin(hook, vm) {
  hook.doneEach(function () {
    var codeBlocks = document.querySelectorAll('.markdown-section pre');
    codeBlocks.forEach(function (pre) {
      if (pre.querySelector('.docsify-copy-code-button')) return;

      var button = document.createElement('button');
      button.className = 'docsify-copy-code-button';
      button.textContent = 'Copy';

      button.addEventListener('click', function () {
        var code = pre.querySelector('code');
        if (!code) return;

        var text = code.innerText || code.textContent;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            button.textContent = 'Copied!';
            setTimeout(function () { button.textContent = 'Copy'; }, 2000);
          });
        } else {
          var textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          try {
            document.execCommand('copy');
            button.textContent = 'Copied!';
            setTimeout(function () { button.textContent = 'Copy'; }, 2000);
          } catch (err) {
            button.textContent = 'Error';
          }
          document.body.removeChild(textarea);
        }
      });

      pre.style.position = 'relative';
      pre.appendChild(button);
    });
  });
}

window.$docsify = window.$docsify || {};
window.$docsify.plugins = (window.$docsify.plugins || []).concat(plugin);
