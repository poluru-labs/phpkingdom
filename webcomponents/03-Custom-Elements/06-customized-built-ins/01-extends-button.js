try {
  class FancyBtn extends HTMLButtonElement {
    connectedCallback() { this.style.background = '#ecfeff'; }
  }
  customElements.define('fancy-btn', FancyBtn, { extends: 'button' });
  document.getElementById('out').textContent = 'defined fancy-btn';
} catch (e) {
  document.getElementById('out').textContent = e.message;
}
