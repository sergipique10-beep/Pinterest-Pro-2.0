/* Crea elementos SVG mediante DOM API (createElementNS) — sin innerHTML */

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function makeSvg(attrs, ...children) {
  const svg = svgEl('svg', { 'aria-hidden': 'true', ...attrs });
  children.forEach(c => svg.appendChild(c));
  return svg;
}

/* Logo de Pinterest */
export function iconPinterest() {
  return makeSvg(
    { viewBox: '0 0 24 24', width: '34', height: '34' },
    svgEl('path', {
      fill: '#E60023',
      d: 'M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174' +
         '-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965' +
         's-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914' +
         ' 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995' +
         '-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495' +
         ' 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207' +
         ' 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345' +
         'l-.333 1.36c-.053.22-.174.267-.402.161' +
         '-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262' +
         ' 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464' +
         '-1.216 0-2.359-.632-2.75-1.378l-.748 2.853' +
         'c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24' +
         'c6.627 0 12-5.373 12-12S18.627 0 12 0z',
    })
  );
}

/* Lupa de búsqueda */
export function iconSearch() {
  return makeSvg(
    { viewBox: '0 0 24 24', width: '20', height: '20', class: 'header__search-icon' },
    svgEl('path', {
      fill: 'currentColor',
      d: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16' +
         'c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5z' +
         'M9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    })
  );
}

/* Enlace externo (flecha diagonal) */
export function iconExternalLink() {
  return makeSvg(
    {
      viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    },
    svgEl('path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }),
    svgEl('polyline', { points: '15 3 21 3 21 9' }),
    svgEl('line', { x1: '10', y1: '14', x2: '21', y2: '3' })
  );
}

/* X para cerrar modal */
export function iconClose() {
  return makeSvg(
    {
      viewBox: '0 0 24 24', width: '18', height: '18', fill: 'none',
      stroke: 'currentColor', 'stroke-width': '2.5', 'stroke-linecap': 'round',
    },
    svgEl('line', { x1: '18', y1: '6', x2: '6', y2: '18' }),
    svgEl('line', { x1: '6',  y1: '6', x2: '18', y2: '18' })
  );
}

/* Corazón para likes */
export function iconHeart() {
  return makeSvg(
    { viewBox: '0 0 24 24', width: '14', height: '14' },
    svgEl('path', {
      fill: 'currentColor',
      d: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5' +
         ' 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09' +
         'C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5' +
         'c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    })
  );
}
