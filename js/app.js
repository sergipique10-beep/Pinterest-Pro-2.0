import { getPhotos, searchPhotos } from './api.js';
import { createHeader } from './components/Header.js';
import {
  createGallery,
  showLoader,
  showError,
  renderPhotos,
} from './components/Gallery.js';

// ── State ─────────────────────────────────────────────────────────────────────
let initialPhotos = [];   
let activeModal   = null; 

// ── DOM skeleton ─────────────────────────────────────────────────────────────
const app     = document.getElementById('app');
const main    = document.createElement('main');
const gallery = createGallery();

main.className = 'main';
main.appendChild(gallery);

const header = createHeader({
  onSearch:    handleSearch,
  onLogoClick: handleLogoClick,
});

app.appendChild(header);
app.appendChild(main);

// ── Init ──────────────────────────────────────────────────────────────────────
async function init() {
  showLoader(gallery);
  try {
    const photos = await getPhotos(1, 30);
    initialPhotos = photos;
    renderPhotos(gallery, photos, openModal);
  } catch (err) {
    showError(gallery, getErrorMessage(err));
  }
}

// ── Search handler ────────────────────────────────────────────────────────────
async function handleSearch(query) {
  clearSearchTitle();
  showLoader(gallery);

  try {
    const { photos, total } = await searchPhotos(query, 1, 30);
    setSearchTitle(query, total);
    renderPhotos(gallery, photos, openModal);
  } catch (err) {
    showError(gallery, getErrorMessage(err));
  }
}

// ── Logo click → restore initial state ───────────────────────────────────────
function handleLogoClick() {
  clearSearchTitle();
  renderPhotos(gallery, initialPhotos, openModal);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Search title helpers ──────────────────────────────────────────────────────
function setSearchTitle(query, total) {
  clearSearchTitle();
  const h2 = document.createElement('h2');
  h2.className = 'search-title';
  h2.id = 'js-search-title';
  h2.innerHTML = `Resultados para "<em>${escapeHtml(query)}</em>" <span>${total.toLocaleString('es-ES')} fotos</span>`;
  main.insertBefore(h2, gallery);
}

function clearSearchTitle() {
  document.getElementById('js-search-title')?.remove();
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function openModal(photo) {
  closeModal();

  const description = photo.description || photo.alt_description || '';
  const tags        = photo.tags?.slice(0, 8) ?? [];
  const avatarSrc   = photo.user.profile_image?.medium ?? '';

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Detalle de la imagen');

  backdrop.innerHTML = `
    <div class="modal">
      <button class="modal__close" id="js-modal-close" aria-label="Cerrar">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none"
             stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6"  y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <img
        class="modal__img"
        src="${photo.urls.regular}"
        alt="${photo.alt_description || description || photo.user.name}"
      />

      <div class="modal__body">
        <div class="modal__actions">
          <button class="modal__save-btn">Guardar</button>
          <a
            class="modal__unsplash-link"
            href="${photo.links.html}?utm_source=pinterest_clone&utm_medium=referral"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Ver en Unsplash
          </a>
        </div>

        ${description ? `<p class="modal__description">${escapeHtml(description)}</p>` : ''}

        <div class="modal__user">
          ${avatarSrc ? `<img class="modal__avatar" src="${avatarSrc}" alt="${photo.user.name}"/>` : ''}
          <div class="modal__user-info">
            <span class="modal__user-name">${photo.user.name}</span>
            <span class="modal__user-label">Fotógrafo</span>
          </div>
        </div>

        ${tags.length ? `
          <div class="modal__tags" aria-label="Etiquetas">
            ${tags.map(t => `<span class="modal__tag">${escapeHtml(t.title)}</span>`).join('')}
          </div>` : ''}
      </div>
    </div>
  `;

  // tag click → search by tag
  backdrop.querySelectorAll('.modal__tag').forEach((tag) => {
    tag.addEventListener('click', () => {
      closeModal();
      handleSearch(tag.textContent);
    });
  });

  backdrop.querySelector('#js-modal-close').addEventListener('click', closeModal);

  // click outside modal closes it
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', onEscKey);
  document.body.style.overflow = 'hidden';
  document.body.appendChild(backdrop);
  activeModal = backdrop;
}

function closeModal() {
  if (!activeModal) return;
  activeModal.remove();
  activeModal = null;
  document.removeEventListener('keydown', onEscKey);
  document.body.style.overflow = '';
}

function onEscKey(e) {
  if (e.key === 'Escape') closeModal();
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getErrorMessage(err) {
  if (err.message.includes('401') || err.message.toLowerCase().includes('unauthorized')) {
    return 'API Key no válida. Edita <code>js/api.js</code> y añade tu Access Key de Unsplash.';
  }
  return err.message || 'Error de red. Comprueba tu conexión e inténtalo de nuevo.';
}

// ── Start ─────────────────────────────────────────────────────────────────────
init();
