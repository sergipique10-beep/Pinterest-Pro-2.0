export function createCard(photo, onCardClick) {
  const article = document.createElement('article');
  article.className = 'card';
  article.setAttribute('role', 'button');
  article.setAttribute('tabindex', '0');
  article.setAttribute('aria-label', photo.alt_description || photo.description || 'Foto de Unsplash');

  const description = photo.description || photo.alt_description || '';
  const avatarSrc   = photo.user.profile_image?.small ?? '';
  const userName    = photo.user.name;

  article.innerHTML = `
    <div class="card__img-wrap">
      <img
        class="card__img"
        src="${photo.urls.small}"
        alt="${photo.alt_description || description || userName}"
        loading="lazy"
      />
      <div class="card__overlay">
        <div class="card__top-actions">
          <button class="card__save-btn" aria-label="Guardar pin">Guardar</button>
          <a
            class="card__ext-link"
            href="${photo.links.html}?utm_source=pinterest_clone&utm_medium=referral"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver en Unsplash"
            title="Ver en Unsplash"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                 stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
        ${description ? `<p class="card__description">${description}</p>` : ''}
      </div>
    </div>

    <footer class="card__footer">
      <div class="card__user">
        ${avatarSrc ? `<img class="card__avatar" src="${avatarSrc}" alt="${userName}" loading="lazy"/>` : ''}
        <span class="card__username">${userName}</span>
      </div>
      <div class="card__likes" aria-label="${photo.likes} me gusta">
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
            2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3
            19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <span>${photo.likes.toLocaleString('es-ES')}</span>
      </div>
    </footer>
  `;

  // click abre modal (excepto en el enlace externo y el botón guardar)
  article.addEventListener('click', (e) => {
    if (e.target.closest('.card__ext-link') || e.target.closest('.card__save-btn')) return;
    onCardClick(photo);
  });

  article.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onCardClick(photo);
    }
  });

  return article;
}
