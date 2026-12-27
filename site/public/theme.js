// The dark mode switch above the demos and the demo libraries. Each of them reads the choice from the key below when it
// loads and follows every change of it, so all brands show the same theme. A demo library has a switch of its own, and
// this one follows it. Choosing a theme turns dark on or off (see demo-choice.js),
// and the visitor can change it after that. Without this script the switch stays hidden.
{
  const key = 'confection-demo-theme';
  const button = document.querySelector('.confection-theme');
  const stored = () => {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const store = (value) => {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // The choice still holds for the page that is open.
    }
  };
  if (button) {
    const show = (on) => button.setAttribute('aria-pressed', String(on));
    show(stored() !== 'light');
    button.addEventListener('click', () => {
      const on = button.getAttribute('aria-pressed') !== 'true';
      show(on);
      store(on ? 'dark' : 'light');
    });
    addEventListener('storage', (event) => {
      if (event.key === key) {
        show(event.newValue === 'dark');
      }
    });
    button.hidden = false;
  }
}
