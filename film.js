(() => {
  const films = [...document.querySelectorAll("[data-film]")], button = document.querySelector(".dur");
  if (!films.length || !window.IntersectionObserver) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), seen = new Set();
  let play = !calm.matches && !navigator.connection?.saveData;
  const run = f => {
    let v = f.querySelector("video");
    if (!play || !seen.has(f)) { v?.pause(); return; }
    if (!v) {
      v = document.createElement("video");
      v.muted = v.loop = v.playsInline = v.disablePictureInPicture = true;
      v.tabIndex = -1;
      v.setAttribute("aria-hidden", "true");
      v.addEventListener("playing", () => f.classList.add("on"), { once: true });
      v.src = f.dataset.film;
      f.append(v);
    }
    v.play().catch(e => { if (e.name === "NotAllowedError") set(false); });
  };
  const set = on => {
    play = on;
    button.textContent = on ? button.dataset.stop : button.dataset.play;
    films.forEach(run);
  };
  button.addEventListener("click", () => set(!play));
  calm.addEventListener("change", () => { if (calm.matches) set(false); });
  const eye = new IntersectionObserver(l => l.forEach(x => {
    x.isIntersecting ? seen.add(x.target) : seen.delete(x.target);
    run(x.target);
  }), { threshold: .2 });
  const go = () => { set(play); button.hidden = false; films.forEach(f => eye.observe(f)); };
  document.readyState === "complete" ? go() : addEventListener("load", go);
})();
