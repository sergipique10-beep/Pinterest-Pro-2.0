export function createHeader({ onSearch, onLogoClick }) {
  const header = document.createElement('header');
  header.className = 'header';

  header.innerHTML = `
    <div class="header__inner">
      <a href="#" class="header__logo" id="js-logo" aria-label="Volver al inicio">
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path fill="#E60023" d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174
            -.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965
            s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914
            1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995
            -.283 1.194.599 2.169 1.777 2.169
            2.133 0 3.772-2.249 3.772-5.495
            0-2.873-2.064-4.882-5.012-4.882
            -3.414 0-5.418 2.561-5.418 5.207
            0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345
            l-.333 1.36c-.053.22-.174.267-.402.161
            -1.499-.698-2.436-2.889-2.436-4.649
            0-3.785 2.75-7.262 7.929-7.262
            4.163 0 7.398 2.967 7.398 6.931
            0 4.136-2.607 7.464-6.227 7.464
            -1.216 0-2.359-.632-2.75-1.378l-.748 2.853
            c-.271 1.043-1.002 2.35-1.492 3.146
            C9.57 23.812 10.763 24 12 24
            c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
        </svg>
        <span class="header__logo-text">Pinterest</span>
      </a>

      <nav class="header__search">
        <form class="header__search-form" id="js-search-form" role="search">
          <svg class="header__search-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5
              6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5z
              M9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            type="search"
            class="header__search-input"
            id="js-search-input"
            placeholder="Buscar"
            autocomplete="off"
            aria-label="Buscar imágenes"
          />
        </form>
      </nav>

      <div class="header__nav">
        <button class="header__nav-btn header__nav-btn--active">Explorar</button>
      </div>
    </div>
  `;

  const form  = header.querySelector('#js-search-form');
  const input = header.querySelector('#js-search-input');
  const logo  = header.querySelector('#js-logo');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;
    onSearch(query);
    input.value = '';    // limpia el input tras cada búsqueda
    input.blur();
  });

  logo.addEventListener('click', (e) => {
    e.preventDefault();
    onLogoClick();
  });

  return header;
}
