const el = document.getElementById("lightning-strikes");
const strikeTimestamps = [];

const ws = new WebSocket("wss://ws1.blitzortung.org");

ws.onopen = () => {
  ws.send(JSON.stringify({ a: 111 }));
};

ws.onmessage = () => {
  strikeTimestamps.push(performance.now());
};

// Update the single number at 10 Hz (every 100 ms)
setInterval(() => {
  const now = performance.now();
  const cutoff = now - 5000;

  while (strikeTimestamps.length > 0 && strikeTimestamps[0] < cutoff) {
    strikeTimestamps.shift();
  }

  if (el) {
    el.textContent = String(strikeTimestamps.length);
  }
}, 100);