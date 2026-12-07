const spilListe = document.getElementById("spil-liste");

const kategorier = [
  "Mord mysterie",
  "Selskab",
  "Brug kroppen",
  "Kortspil",
  "Gammeldags",
  "Brain twister"
];

const niveauPrikker = {
  Let: 1,
  Mellem: 2,
  Svær: 3
};

function visSpil(liste) {
  spilListe.innerHTML = "";

  kategorier.forEach(kategori => {
    let kort = "";

    liste.filter(game => game.category === kategori).forEach(game => {
      let spillere = `${game.minPlayers} - ${game.maxPlayers}`;
      if (game.minPlayers === game.maxPlayers) {
        spillere = `${game.minPlayers}`;
      }

      let tid = `${game.minTime} - ${game.maxTime}`;
      if (game.minTime === game.maxTime) {
        tid = `${game.minTime}`;
      }

      const antalPrikker = niveauPrikker[game.difficulty] ?? 0;
      const prikker = "●".repeat(antalPrikker);

      kort += `
        <article class="kort" data-category="${game.category}">
          <img src="${game.image}" alt="${game.title}">
          <h3>${game.title}</h3>
          <div class="kort__metadata">
          <p class="tag">${game.category === "Gammeldags" ? "Gammel" : game.category}</p>
            <div class="kort__difficulty"
                 aria-label="Sværhedsgrad: ${game.difficulty}, ${antalPrikker} prikker">
              <span class="kort__difficulty-dots" aria-hidden="true">${prikker}</span>
              <span>${game.difficulty}</span>
            </div>
          </div>
          <p>${tid} min</p>
          <p>${spillere} spillere</p>
        </article>
      `;
    });

    if (kort === "") return;

    spilListe.innerHTML += `
      <h2 class="kategorioverskrift" data-category="${kategori}">${kategori}</h2>
      <div class="raekke">${kort}</div>
    `;
  });
}

visSpil(games);

const tilbageTopKnap = document.getElementById("tilbage-top");

// Tilbage-til-toppen-knap baseret på scrollposition
if (tilbageTopKnap) {
  window.addEventListener("scroll", () => {
    tilbageTopKnap.hidden = window.scrollY < 400;
  }, { passive: true });

  tilbageTopKnap.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}