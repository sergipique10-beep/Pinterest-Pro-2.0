import './Card.css';
import { iconExternalLink, iconHeart } from '../../utils/icons.js';

export function createCard(photo, onCardClick) {
  /* ── Raíz ──────────────────────────────────────────────── */
  const article = document.createElement('article');
  article.className = 'card';
  article.setAttribute('role', 'button');
  article.setAttribute('tabindex', '0');
  article.setAttribute('aria-label', photo.alt_description || photo.description || 'Foto de Unsplash');

  /* ── Imagen + overlay ──────────────────────────────────── */
  const imgWrap = document.createElement('div');
  imgWrap.className = 'card__img-wrap';

  const img = document.createElement('img');
  img.className = 'card__img';
  img.src = photo.urls.small;
  img.alt = photo.alt_description || photo.description || photo.user.name;
  img.loading = 'eager';

  /* Overlay */
  const overlay = document.createElement('div');
  overlay.className = 'card__overlay';

  /* Acciones superiores */
  const topActions = document.createElement('div');
  topActions.className = 'card__top-actions';

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.className = 'card__save-btn';
  saveBtn.setAttribute('aria-label', 'Guardar pin');
  saveBtn.textContent = 'Guardar';

  const extLink = document.createElement('a');
  extLink.className = 'card__ext-link';
  extLink.href = `${photo.links.html}?utm_source=pinterest_clone&utm_medium=referral`;
  extLink.target = '_blank';
  extLink.rel = 'noopener noreferrer';
  extLink.setAttribute('aria-label', 'Ver en Unsplash');
  extLink.appendChild(iconExternalLink());

  topActions.appendChild(saveBtn);
  topActions.appendChild(extLink);

  /* Descripción (opcional) */
  const description = photo.description || photo.alt_description || '';
  if (description) {
    const desc = document.createElement('p');
    desc.className = 'card__description';
    desc.textContent = description;
    overlay.appendChild(topActions);
    overlay.appendChild(desc);
  } else {
    overlay.appendChild(topActions);
  }

  imgWrap.appendChild(img);
  imgWrap.appendChild(overlay);

  /* ── Footer ────────────────────────────────────────────── */
  const footer = document.createElement('footer');
  footer.className = 'card__footer';

  const userDiv = document.createElement('div');
  userDiv.className = 'card__user';

  const avatarSrc = photo.user.profile_image?.small ?? '';
  if (avatarSrc) {
    const avatar = document.createElement('img');
    avatar.className = 'card__avatar';
    avatar.src = avatarSrc;
    avatar.alt = photo.user.name;
    avatar.loading = 'lazy';
    userDiv.appendChild(avatar);
  }

  const username = document.createElement('span');
  username.className = 'card__username';
  username.textContent = photo.user.name;
  userDiv.appendChild(username);

  const likesDiv = document.createElement('div');
  likesDiv.className = 'card__likes';
  likesDiv.setAttribute('aria-label', `${photo.likes} me gusta`);

  const heartIcon = iconHeart();
  heartIcon.setAttribute('class', 'card__heart');

  const likesCount = document.createElement('span');
  likesCount.textContent = photo.likes.toLocaleString('es-ES');

  likesDiv.appendChild(heartIcon);
  likesDiv.appendChild(likesCount);

  footer.appendChild(userDiv);
  footer.appendChild(likesDiv);

  /* ── Ensamblado ────────────────────────────────────────── */
  article.appendChild(imgWrap);
  article.appendChild(footer);

  /* ── Eventos ───────────────────────────────────────────── */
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
