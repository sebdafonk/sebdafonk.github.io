// The six strings under the logo: they drift slowly and vibrate when the pointer crosses them.
(() => {
  const svg = document.querySelector('.strings');
  if (!svg) return;
  const paths = [...svg.querySelectorAll('path')];
  const energy = paths.map((_, i) => 26 - i * 2.5);
  const at = paths.map(() => 0.33);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, lastY = null, visible = true;

  const draw = (t) => paths.forEach((path, i) => {
    let d = '';
    for (let n = 0; n <= 80; n++) {
      const x = n / 80;
      const near = Math.exp(-(((x - at[i]) * 3) ** 2));
      const pluck = energy[i] * near * Math.sin((2 + i % 3) * 2 * Math.PI * x + i * 0.4) * Math.cos(t * (9 + i));
      const drift = 5 * Math.sin(3 * Math.PI * x + t * 0.9 + i * 0.35);
      const y = 60 + i * 24 + Math.sin(Math.PI * x) * (pluck + drift);
      d += (n ? 'L' : 'M') + (x * 1000).toFixed(1) + ' ' + y.toFixed(1);
    }
    path.setAttribute('d', d);
    energy[i] *= 0.982;
  });

  const loop = (ms) => { draw(ms / 1000); raf = requestAnimationFrame(loop); };
  const sync = () => {
    cancelAnimationFrame(raf);
    if (still.matches) { energy.fill(0); draw(0); }
    else if (visible) raf = requestAnimationFrame(loop);
  };

  svg.addEventListener('pointermove', (e) => {
    const box = svg.getBoundingClientRect();
    const y = (e.clientY - box.top) / box.height * 240;
    if (lastY !== null && lastY !== y) paths.forEach((_, i) => {
      const s = 60 + i * 24;
      if ((lastY - s) * (y - s) <= 0) { energy[i] = 30; at[i] = (e.clientX - box.left) / box.width; }
    });
    lastY = y;
  });
  svg.addEventListener('pointerleave', () => { lastY = null; });
  still.addEventListener('change', sync);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(svg);
})();
