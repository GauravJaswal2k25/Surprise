let currentPage = 1;
let musicStarted = false;

function nextPage() {
  document.getElementById(`page${currentPage}`).classList.add("hidden");
  currentPage++;
  document.getElementById(`page${currentPage}`).classList.remove("hidden");
  startMusic();
}

function startMusic() {
  if (!musicStarted) {
    const music = document.getElementById("bgMusic");
    music.volume = 0.4;
    music.play();
    musicStarted = true;
  }
}

function moveButton() {
  const btn = document.getElementById("noBtn");
  btn.style.position = "absolute";
  btn.style.top = Math.random() * 70 + "%";
  btn.style.left = Math.random() * 70 + "%";
}
