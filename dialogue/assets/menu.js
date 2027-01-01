(() => {
  const nav = document.querySelector('.mast nav');
  if (!nav) return;
  const toggle = nav.querySelector('.menu-button');
  const groups = [...nav.querySelectorAll('li button')];
  let hovered = null;
  function set(button, open) {
    button.setAttribute('aria-expanded', String(open));
    if (button !== toggle) document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  }
  function closeAll() {
    hovered = null;
    groups.forEach(b => set(b, false));
    set(toggle, false);
  }
  // Let mouse users explore plain text menus. Touch and keyboard still activate on demand.
  for (const button of groups) {
    const item = button.parentElement;
    item.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || toggle.offsetWidth || nav.querySelector('ul ul :focus')) return;
      groups.forEach(b => set(b, b === button));
      hovered = button;
    });
    item.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse' || toggle.offsetWidth || item.querySelector('ul :focus')) return;
      set(button, false);
      hovered = null;
    });
  }
  nav.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    const open = hovered === button || button.getAttribute('aria-expanded') !== 'true';
    hovered = null;
    groups.forEach(b => set(b, false));
    set(button, open);
  });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) closeAll(); });
  nav.addEventListener('focusout', e => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) closeAll(); });
  nav.addEventListener('keydown', e => {
    hovered = null;
    if (e.key === 'Escape') {
      const b = groups.find(b => b.getAttribute('aria-expanded') === 'true') || toggle;
      set(b, false);
      if (b.offsetWidth) b.focus();
    }
    if (e.key === 'ArrowDown' && groups.includes(e.target)) {
      e.preventDefault();
      groups.forEach(b => set(b, b === e.target));
      e.target.nextElementSibling.querySelector('a').focus();
    }
  });
})();
