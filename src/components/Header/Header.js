import './Header.css';
import { iconPinterest, iconSearch } from '../../utils/icons.js';

export function createHeader({ onSearch, onLogoClick }) {
  /* ── Raíz ──────────────────────────────────────────────── */
  const header = document.createElement('header');
  header.className = 'header';

  const inner = document.createElement('div');
  inner.className = 'header__inner';

  /* ── Logo ──────────────────────────────────────────────── */
  const logo = document.createElement('a');
  logo.className = 'header__logo';
  logo.href = '#';
  logo.setAttribute('aria-label', 'Volver al inicio');

  const logoText = document.createElement('span');
  logoText.className = 'header__logo-text';
  logoText.textContent = 'Pinterest';

  logo.appendChild(iconPinterest());
  logo.appendChild(logoText);

  /* ── Buscador ──────────────────────────────────────────── */
  const searchNav = document.createElement('nav');
  searchNav.className = 'header__search';
  searchNav.setAttribute('aria-label', 'Buscador');

  const form = document.createElement('form');
  form.className = 'header__search-form';
  form.setAttribute('role', 'search');

  const input = document.createElement('input');
  input.type = 'search';
  input.className = 'header__search-input';
  input.placeholder = 'Buscar';
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('aria-label', 'Buscar imágenes');

  form.appendChild(iconSearch());
  form.appendChild(input);
  searchNav.appendChild(form);

  /* ── Navegación ────────────────────────────────────────── */
  const nav = document.createElement('nav');
  nav.className = 'header__nav';
  nav.setAttribute('aria-label', 'Navegación principal');

  const exploreBtn = document.createElement('button');
  exploreBtn.type = 'button';
  exploreBtn.className = 'header__nav-btn header__nav-btn--active';
  exploreBtn.textContent = 'Explorar';

  nav.appendChild(exploreBtn);

  /* ── Ensamblado ────────────────────────────────────────── */
  inner.appendChild(logo);
  inner.appendChild(searchNav);
  inner.appendChild(nav);
  header.appendChild(inner);

  /* ── Eventos ───────────────────────────────────────────── */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;
    onSearch(query);
    input.value = '';   // limpia el input tras cada búsqueda
    input.blur();
  });

  logo.addEventListener('click', (e) => {
    e.preventDefault();
    onLogoClick();
  });

  return header;
}
