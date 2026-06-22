import { createCard } from './Card.js';

export function createGallery() {
  const section = document.createElement('section');
  section.className = 'gallery';
  section.id = 'js-gallery';
  section.setAttribute('aria-label', 'Galería de imágenes');
  return section;
}

export function showLoader(gallery) {
  gallery.className = 'gallery gallery--loading';
  gallery.innerHTML = `
    <div class="loader" role="status" aria-live="polite">
      <div class="loader__spinner"></div>
      <p class="loader__text">Cargando imágenes…</p>
    </div>
  `;
}

export function showError(gallery, message) {
  gallery.className = 'gallery gallery--empty';
  gallery.innerHTML = `
    <div class="state-msg state-msg--error" role="alert">
      <div class="state-msg__icon">😕</div>
      <p class="state-msg__title">Algo salió mal</p>
      <p class="state-msg__subtitle">${message}</p>
    </div>
  `;
}

export function showEmpty(gallery) {
  gallery.className = 'gallery gallery--empty';
  gallery.innerHTML = `
    <div class="state-msg">
      <div class="state-msg__icon">🔍</div>
      <p class="state-msg__title">Sin resultados</p>
      <p class="state-msg__subtitle">Prueba con otras palabras clave</p>
    </div>
  `;
}

export function renderPhotos(gallery, photos, onCardClick) {
  gallery.className = 'gallery';
  gallery.innerHTML = '';

  if (!photos || photos.length === 0) {
    showEmpty(gallery);
    return;
  }

  const fragment = document.createDocumentFragment();
  photos.forEach((photo) => {
    fragment.appendChild(createCard(photo, onCardClick));
  });
  gallery.appendChild(fragment);
}
