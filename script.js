function renderGames() {
  const games = window.getGamezoneGames();
  const list = document.getElementById('gameList');
  const count = document.getElementById('gameCount');
  const empty = document.getElementById('emptyState');
  count.textContent = `${games.length} OYUN`;
  empty.hidden = games.length !== 0;
  list.innerHTML = games.map(game => `
    <article class="game-card">
      <div class="game-image-wrap"><img src="${escapeHTML(game.image)}" alt="${escapeHTML(game.name)}" onerror="this.src='https://placehold.co/640x420/251b46/ffffff?text=GAMEZONE'"><span>${escapeHTML(game.year)}</span></div>
      <div class="game-card-content"><span class="game-genre">${escapeHTML(game.genre)}</span><h3>${escapeHTML(game.name)}</h3><p>${escapeHTML(game.description)}</p><div class="game-platform">${escapeHTML(game.platform)}</div></div>
    </article>`).join('');
}
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
const games = window.getGamezoneGames();

const imagePaths = {
    3: "images/forza5.jpg",
    9: "images/mc.jpg",
    4: "images/rdr.jpg",
    12: "images/wu.jpg",
    5: "images/cp.jpg",
    8: "images/er.jpg",
    1: "images/gta5.jpg",
    11: "images/sp.jpg",
    6: "images/witcher.jpg",
    10: "images/re.jpg",
    7: "images/gow.jpg",
    2: "images/valo.jpg",
    13: "images/cs2.jpg",
};

games.forEach(game => {
    if (imagePaths[game.id]) {
        game.image = imagePaths[game.id];
    }
});

window.saveGamezoneGames(games);

document.addEventListener('DOMContentLoaded', renderGames);
window.addEventListener('storage', event => { if (event.key === window.GAMEZONE_STORAGE_KEY) renderGames(); });
