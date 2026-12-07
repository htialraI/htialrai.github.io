const el = document.getElementById("counter");
let n = 0;

const timer = setInterval(() => {
  n += 1;
  el.textContent = n;
}, 20);