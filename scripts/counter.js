const el = document.getElementById("counter");
let n = 0, timer = null;

const reset = () => { clearInterval(timer); n = 0; if (el) el.textContent = 0; };
const start = () => {
  reset();
  timer = setInterval(() => {
    if (el) el.textContent = ++n;
    if (n >= 500) clearInterval(timer);
  }, 20);
};
const sync = () => (document.hidden ? reset() : start());

document.addEventListener("visibilitychange", sync);
window.addEventListener("pagehide", reset);
sync();