const url = "https://ice1.somafm.com/dronezone-128-mp3";
const audio = new Audio();
audio.referrerPolicy = "no-referrer";
audio.loop = true;
audio.src = url;

const play = () => audio.play().catch(() => {});
play();
window.addEventListener("pointerdown", play, { once: true });