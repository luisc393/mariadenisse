// Buscador y filtros del archivo de artículos (español e inglés).
export function iniciarFiltros(params) {
  const lista = document.getElementById('lista');
  if (!lista) return;
  const items = Array.from(lista.querySelectorAll('.tarjeta'));
  const fTexto = document.getElementById('f-texto');
  const fTema = document.getElementById('f-tema');
  const anios = Array.from(document.querySelectorAll('#f-anios button'));
  const contador = document.getElementById('contador');
  const vacio = document.getElementById('vacio');
  const norm = (s) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const textos = items.map((li) => norm(li.textContent || ''));
  let anio = params.get('anio') || '';

  // Leer filtros de la dirección (?tema=...&anio=...)
  const opt = Array.from(fTema.options).find((o) => o.dataset.slug && o.dataset.slug === params.get('tema'));
  if (opt) fTema.value = opt.value;

  function aplicar() {
    const q = norm(fTexto.value.trim());
    let n = 0;
    items.forEach((li, i) => {
      const ok = (!anio || li.dataset.anio === anio)
        && (!fTema.value || li.dataset.tema === fTema.value)
        && (!q || textos[i].includes(q));
      li.hidden = !ok;
      if (ok) n++;
    });
    anios.forEach((b) => b.setAttribute('aria-pressed', String(b.value === anio)));
    contador.textContent = `${n} ${n === 1 ? contador.dataset.uno : contador.dataset.varios}`;
    vacio.hidden = n !== 0;
  }
  anios.forEach((b) => b.addEventListener('click', () => { anio = b.value; aplicar(); }));
  [fTexto, fTema].forEach((el) => el.addEventListener('input', aplicar));
  aplicar();
}
