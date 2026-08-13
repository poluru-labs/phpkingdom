let ok = true;
try {
  customElements.define('detect-x-' + Date.now(), class extends HTMLButtonElement {}, { extends: 'button' });
} catch { ok = false; }
document.getElementById('out').textContent = 'customized built-ins: ' + ok;
