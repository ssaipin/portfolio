(() => {
  const v = document.createElement('video');
  v.className = 'sakura-video';
  v.muted = v.loop = v.playsInline = true;
  v.poster = 'image/sakura.jpg';
  v.src = 'image/sakura.mp4';
  v.setAttribute('aria-hidden', 'true');
  document.body.prepend(v);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {});
})();
