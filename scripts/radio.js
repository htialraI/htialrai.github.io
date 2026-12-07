const url = "https://stream.radioparadise.com/mp3-128";
const audio = new Audio(url);
audio.loop = true;

const play = () => audio.play().catch(() => {});
play();
window.addEventListener("pointerdown", play, { once: true });