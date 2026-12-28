(function () {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // Edad
  const age = $('#ageModal');
  if (get('ageConfirmed') !== 'true') { age.hidden = false; $('#yesBtn').focus({ preventScroll: true }); }
  $('#yesBtn').onclick = () => { try { localStorage.setItem('ageConfirmed', 'true'); } catch (e) {} age.hidden = true; };
  $('#noBtn').onclick = () => { location.href = 'https://www.google.es/'; };

  // Menú
  const b = $('.hamburger'), n = $('#navLinks');
  const menu = (on) => { b.classList.toggle('active', on); n.classList.toggle('active', on); b.setAttribute('aria-expanded', on); };
  b.onclick = () => menu(!n.classList.contains('active'));
  n.onclick = (e) => { if (e.target.closest('a')) menu(false); };

  // Carrusel
  const slides = $$('.slide'), dots = $$('.dot');
  if (slides.length) {
    let i = 0, t;
    const show = (k) => {
      i = (k + slides.length) % slides.length;
      slides.forEach((s, j) => { s.classList.toggle('active', j === i); s.inert = j !== i; });
      dots.forEach((d, j) => d.classList.toggle('active', j === i));
    };
    const auto = () => { clearInterval(t); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) t = setInterval(() => show(i + 1), 6000); };
    $('#prevSlide').onclick = () => { show(i - 1); auto(); };
    $('#nextSlide').onclick = () => { show(i + 1); auto(); };
    dots.forEach((d, j) => { d.onclick = () => { show(j); auto(); }; });
    show(0); auto();
  }

  // Sabores
  const q = $('#q');
  if (q) {
    const f = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const li = $$('#fl li').map((e) => [e, f(e.dataset.t)]), bt = $$('.filt button');
    const go = () => {
      const w = f(q.value).split(/\s+/).filter(Boolean); let k = 0;
      li.forEach(([e, t]) => { const ok = w.every((x) => t.includes(x)); e.hidden = !ok; if (ok) k++; });
      $('#qn').textContent = k ? k + (k === 1 ? ' sabor' : ' sabores') : 'No hay ninguno con ese nombre. Prueba con otra fruta.';
      bt.forEach((x) => x.classList.toggle('on', x.dataset.q === q.value));
    };
    q.oninput = go; bt.forEach((x) => { x.onclick = () => { q.value = x.dataset.q; go(); }; });
    go();
  }
})();
