"use strict";
const el = id => document.getElementById(id);
const music = el("music");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function syncAudio() {
  el("play").textContent = music.paused ? "Reproducir" : "Pausar";
  el("mute").textContent = music.muted ? "Activar sonido" : "Silenciar";
  el("mute").setAttribute("aria-pressed", String(music.muted));
  el("status").textContent = music.error ? "No se pudo cargar el MP3." : music.paused ? "En pausa" : music.muted ? "En silencio" : "Sonando";
}
async function playMusic() {
  try { await music.play(); }
  catch { syncAudio(); if (!music.error) el("status").textContent = "Pulsa Reproducir para escuchar."; }
}
function openLetter() {
  if (el("cover").classList.contains("opening")) return;
  el("cover").classList.add("opening");
  playMusic();
  setTimeout(() => {
    el("cover").hidden = true;
    el("card").hidden = false;
    el("title").focus();
  }, reduced.matches ? 0 : 900);
}
el("open").onclick = el("letter").onclick = openLetter;
el("play").onclick = () => music.paused ? playMusic() : music.pause();
el("mute").onclick = () => { music.muted = !music.muted; };
["playing","pause","volumechange","error"].forEach(event => music.addEventListener(event, syncAudio));
el("again").onclick = () => {
  music.pause();
  music.currentTime = 0;
  el("notice").textContent = "";
  el("card").hidden = true;
  el("cover").classList.remove("opening");
  el("cover").hidden = false;
  el("open").focus();
  window.scrollTo(0,0);
};
el("share").onclick = async () => {
  const msg = el("notice");
  if (location.protocol !== "https:" || !location.hostname.endsWith(".github.io")) {
    msg.textContent = "Publica la tarjeta en GitHub Pages para compartir su enlace.";
    return;
  }
  const url = location.href.split("#")[0];
  try {
    if (navigator.share) { await navigator.share({title:"Una sorpresa para Oscar", url}); return; }
    await navigator.clipboard.writeText(url);
    msg.textContent = "Enlace copiado.";
  } catch (error) { if (error.name !== "AbortError") msg.textContent = "Enlace para compartir: " + url; }
};
syncAudio();
