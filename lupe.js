'use strict';

// Both editions open the complete picture first. Only the enlarged view scrolls.
function bildlupe(image) {
  const viewer = document.createElement('div');
  viewer.className = 'bildlupe';
  const frame = document.createElement('div');
  frame.className = 'lupenrahmen';
  frame.append(image);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.textContent = 'Details vergrößern';
  toggle.addEventListener('click', () => {
    const zoom = frame.classList.toggle('nah');
    toggle.textContent = zoom ? 'Ganzes Bild zeigen' : 'Details vergrößern';
    frame.tabIndex = zoom ? 0 : -1;
    if (zoom) {
      frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
      frame.scrollTop = (frame.scrollHeight - frame.clientHeight) / 2;
      frame.focus({ preventScroll: true });
    }
  });
  viewer.append(toggle, frame);
  return viewer;
}
