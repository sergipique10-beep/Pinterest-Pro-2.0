import './Gallery.css';
import { createCard } from '../Card/Card.js';

export function createGallery() {
  const section = document.createElement('section');
  section.className = 'gallery';
  section.setAttribute('aria-label', 'Galería de imágenes');
  return section;
}

export function showLoader(gallery) {
  _clear(gallery);
  gallery.className = 'gallery gallery--state';

  const loader = document.createElement('div');
  loader.className = 'loader';
  loader.setAttribute('role', 'status');
  loader.setAttribute('aria-live', 'polite');

  const spinner = document.createElement('div');
  spinner.className = 'loader__spinner';

  const text = document.createElement('p');
  text.className = 'loader__text';
  text.textContent = 'Cargando imágenes…';

  loader.appendChild(spinner);
  loader.appendChild(text);
  gallery.appendChild(loader);
}

export function showError(gallery, message) {
  _clear(gallery);
  gallery.className = 'gallery gallery--state';
  gallery.appendChild(_stateMsg('😕', 'Algo salió mal', message, true));
}

export function showEmpty(gallery) {
  _clear(gallery);
  gallery.className = 'gallery gallery--state';
  gallery.appendChild(_stateMsg('🔍', 'Sin resultados', 'Prueba con otras palabras clave'));
}

export function renderPhotos(gallery, photos, onCardClick) {
  _clear(gallery);
  gallery.className = 'gallery';

  if (!photos || photos.length === 0) {
    showEmpty(gallery);
    return;
  }

  const fragment = document.createDocumentFragment();
  photos.forEach((photo) => fragment.appendChild(createCard(photo, onCardClick)));
  gallery.appendChild(fragment);
}

/* ── Helpers privados ─────────────────────────────────────── */
function _clear(gallery) {
  while (gallery.firstChild) gallery.removeChild(gallery.firstChild);
}

function _stateMsg(emoji, title, subtitle, isError = false) {
  const wrapper = document.createElement('div');
  wrapper.className = isError ? 'state-msg state-msg--error' : 'state-msg';
  wrapper.setAttribute('role', isError ? 'alert' : 'status');

  const iconEl = document.createElement('div');
  iconEl.className = 'state-msg__icon';
  iconEl.textContent = emoji;

  const titleEl = document.createElement('p');
  titleEl.className = 'state-msg__title';
  titleEl.textContent = title;

  const subtitleEl = document.createElement('p');
  subtitleEl.className = 'state-msg__subtitle';
  subtitleEl.textContent = subtitle;

  wrapper.appendChild(iconEl);
  wrapper.appendChild(titleEl);
  wrapper.appendChild(subtitleEl);
  return wrapper;
}
