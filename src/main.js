import './styles.css';

import { getPhotos, searchPhotos } from './api/unsplash.js';
import { createHeader }            from './components/Header/Header.js';
import { createGallery, showLoader, showError, renderPhotos } from './components/Gallery/Gallery.js';
import { openModal }               from './components/Modal/Modal.js';

/* ── Estado ──────────────────────────────────────────────── */
let initialPhotos = []; // guarda la primera petición para restaurarla con el logo

/* ── Estructura base del DOM ─────────────────────────────── */
const app  = document.getElementById('app');
const main = document.createElement('main');
main.className = 'main';

const header  = createHeader({ onSearch: handleSearch, onLogoClick: handleLogoClick });
const gallery = createGallery();

main.appendChild(gallery);
app.appendChild(header);
app.appendChild(main);

/* ── Inicio ──────────────────────────────────────────────── */
async function init() {
  showLoader(gallery);
  try {
    const photos = await getPhotos(1, 30);
    initialPhotos = photos;
    renderPhotos(gallery, photos, openModal);
  } catch (err) {
    showError(gallery, _errorMsg(err));
  }
}

/* ── Búsqueda ────────────────────────────────────────────── */
async function handleSearch(query) {
  _removeSearchTitle();
  showLoader(gallery);
  try {
    const { photos, total } = await searchPhotos(query, 1, 30);
    _insertSearchTitle(query, total);
    renderPhotos(gallery, photos, openModal);
  } catch (err) {
    showError(gallery, _errorMsg(err));
  }
}

/* ── Logo: vuelve al estado inicial ──────────────────────── */
function handleLogoClick() {
  _removeSearchTitle();
  renderPhotos(gallery, initialPhotos, openModal);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── Helpers: título de búsqueda ─────────────────────────── */
function _insertSearchTitle(query, total) {
  _removeSearchTitle();

  const h2 = document.createElement('h2');
  h2.className = 'search-title';
  h2.id = 'js-search-title';

  const em = document.createElement('em');
  em.textContent = query;

  const count = document.createElement('span');
  count.className = 'search-title__count';
  count.textContent = `${total.toLocaleString('es-ES')} fotos`;

  h2.appendChild(document.createTextNode('Resultados para "'));
  h2.appendChild(em);
  h2.appendChild(document.createTextNode('" '));
  h2.appendChild(count);

  main.insertBefore(h2, gallery);
}

function _removeSearchTitle() {
  document.getElementById('js-search-title')?.remove();
}

/* ── Helper: mensaje de error legible ────────────────────── */
function _errorMsg(err) {
  const msg = err.message ?? '';
  if (msg.includes('401') || msg.toLowerCase().includes('unauthorized')) {
    return 'API Key no válida. Revisa el archivo .env y añade tu Access Key de Unsplash.';
  }
  return msg || 'Error de red. Comprueba tu conexión e inténtalo de nuevo.';
}

/* ── Arranque ────────────────────────────────────────────── */
init();
