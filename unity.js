const images = [
  "Cuplikan layar 2024-11-04 105941.png",
  "projek projek.png",
  "game.png",
  "inside.png",
  "Cuplikan layar 2024-11-04 104910.png",
  "Cuplikan layar 2024-11-04 105107.png",
  "Cuplikan layar 2024-11-04 105721.png",
  "traileffect.png",
  "sefek coek.png",
  "portfolio.png",
  "mario.png",
  "dialog.png",
  "loading.png",
];

let current = 0;

function slide(step) {
  current = (current + step + images.length) % images.length;

  // Update src gambar
  document.getElementById("slider-image").src = images[current];
}
