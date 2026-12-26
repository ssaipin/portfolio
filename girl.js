(() => {
  const img = document.getElementById('girl');
  const src = i => `image/girl/${i}.webp`;
  const FRONT = 50;
  const looks = {
    left: [FRONT, 62, 66, 70, 80], right: [FRONT, 132, 136, 140, 150],
    up: [FRONT, 210, 215, 225], down: [FRONT, 285, 298]
  };
  const blink = [15, 17, 20, 30, 33];
  [...Object.values(looks).flat(), ...blink].forEach(i => { new Image().src = src(i); });

  let dir = 'left', step = 0, target = 0, want = 'left', goal = 0, moved = 0, nextBlink = 0, blinking = -1;
  function follow(e) {
    const r = img.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2);
    const y = (e.clientY - (r.top + r.height * 0.4)) / (innerHeight / 2);
    want = Math.abs(x) >= Math.abs(y) ? (x < 0 ? 'left' : 'right') : (y < 0 ? 'up' : 'down');
    goal = Math.min(1, Math.max(Math.abs(x), Math.abs(y)));
    moved = performance.now();
  }
  addEventListener('pointermove', follow);
  addEventListener('pointerdown', follow);

  setInterval(() => {
    const now = performance.now(), idle = now - moved > 2000;
    target = idle ? 0 : Math.round(goal * (looks[want].length - 1));
    // return to the front before changing direction
    if (dir !== want && step === 0) dir = want;
    const to = dir === want ? target : 0;
    if (step !== to) { step += Math.sign(to - step); blinking = -1; img.src = src(looks[dir][step]); return; }
    if (idle && step === 0) {
      if (blinking < 0 && now > nextBlink) blinking = 0;
      if (blinking >= 0) {
        if (blinking < blink.length) img.src = src(blink[blinking++]);
        else { img.src = src(FRONT); blinking = -1; nextBlink = now + 2500 + Math.random() * 2000; }
      }
    }
  }, 60);
})();
