import './Modal.css';
import { iconClose, iconExternalLink } from '../../utils/icons.js';

let activeBackdrop = null;

export function openModal(photo, onTagSearch) {
  closeModal();

  const description = photo.description || photo.alt_description || '';
  const tags        = photo.tags?.slice(0, 8) ?? [];
  const avatarSrc   = photo.user.profile_image?.medium ?? '';

  /* ── Backdrop ──────────────────────────────────────────── */
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Detalle de la imagen');

  /* ── Contenedor modal ──────────────────────────────────── */
  const modal = document.createElement('div');
  modal.className = 'modal';

  /* Botón cerrar */
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'modal__close';
  closeBtn.setAttribute('aria-label', 'Cerrar');
  closeBtn.appendChild(iconClose());

  /* Imagen principal */
  const img = document.createElement('img');
  img.className = 'modal__img';
  img.src = photo.urls.regular;
  img.alt = photo.alt_description || description || photo.user.name;

  /* ── Cuerpo ────────────────────────────────────────────── */
  const body = document.createElement('div');
  body.className = 'modal__body';

  /* Acciones */
  const actions = document.createElement('div');
  actions.className = 'modal__actions';

  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.className = 'modal__save-btn';
  saveBtn.textContent = 'Guardar';

  const unsplashLink = document.createElement('a');
  unsplashLink.className = 'modal__unsplash-link';
  unsplashLink.href = `${photo.links.html}?utm_source=pinterest_clone&utm_medium=referral`;
  unsplashLink.target = '_blank';
  unsplashLink.rel = 'noopener noreferrer';

  const linkIcon = iconExternalLink();
  const linkText = document.createElement('span');
  linkText.textContent = 'Ver en Unsplash';
  unsplashLink.appendChild(linkIcon);
  unsplashLink.appendChild(linkText);

  actions.appendChild(saveBtn);
  actions.appendChild(unsplashLink);
  body.appendChild(actions);

  /* Descripción (si existe) */
  if (description) {
    const descEl = document.createElement('p');
    descEl.className = 'modal__description';
    descEl.textContent = description;
    body.appendChild(descEl);
  }

  /* Usuario/fotógrafo */
  const userDiv = document.createElement('div');
  userDiv.className = 'modal__user';

  if (avatarSrc) {
    const avatar = document.createElement('img');
    avatar.className = 'modal__avatar';
    avatar.src = avatarSrc;
    avatar.alt = photo.user.name;
    userDiv.appendChild(avatar);
  }

  const userInfo = document.createElement('div');
  userInfo.className = 'modal__user-info';

  const userName = document.createElement('span');
  userName.className = 'modal__user-name';
  userName.textContent = photo.user.name;

  const userLabel = document.createElement('span');
  userLabel.className = 'modal__user-label';
  userLabel.textContent = 'Fotógrafo';

  userInfo.appendChild(userName);
  userInfo.appendChild(userLabel);
  userDiv.appendChild(userInfo);
  body.appendChild(userDiv);

  /* Tags (si existen) */
  if (tags.length > 0) {
    const tagsDiv = document.createElement('div');
    tagsDiv.className = 'modal__tags';
    tagsDiv.setAttribute('aria-label', 'Etiquetas');

    tags.forEach(({ title }) => {
      const tag = document.createElement('button');
      tag.type = 'button';
      tag.className = 'modal__tag';
      tag.textContent = title;
      tag.addEventListener('click', () => {
        closeModal();
        onTagSearch(title);
      });
      tagsDiv.appendChild(tag);
    });

    body.appendChild(tagsDiv);
  }

  /* ── Ensamblado ────────────────────────────────────────── */
  modal.appendChild(closeBtn);
  modal.appendChild(img);
  modal.appendChild(body);
  backdrop.appendChild(modal);

  /* ── Eventos ───────────────────────────────────────────── */
  closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', _onEsc);
  document.body.style.overflow = 'hidden';
  document.body.appendChild(backdrop);
  activeBackdrop = backdrop;
}

export function closeModal() {
  if (!activeBackdrop) return;
  activeBackdrop.remove();
  activeBackdrop = null;
  document.removeEventListener('keydown', _onEsc);
  document.body.style.overflow = '';
}

function _onEsc(e) {
  if (e.key === 'Escape') closeModal();
}
