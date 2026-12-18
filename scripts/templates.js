function getSearchHintTemplate() {
    return `<p class="search-hint">Please enter at least 3 letters.</p>`;
}

function getNotFoundTemplate() {
    return `<p data-id="not-found">No match found.</p>`;
}

function getTypeBadgesTemplate(pokemon) {
    let typeBadges = "";
    for (let i = 0; i < pokemon.types.length; i++) {
        let typeName = pokemon.types[i].type.name;
        typeBadges += `<span class="type-badge type-${typeName}">${typeName}</span>`;
    }
    return typeBadges;
}

function getPokemonCardTemplate(pokemon) {
    let mainType = pokemon.types[0].type.name;
   let typeBadges = getTypeBadgesTemplate(pokemon);

    return `
        <li>
            <button class="pokemon-card type-${mainType}" type="button" data-pokemon-id="${pokemon.id}" onclick="openDialog(${pokemon.id})">
                <span class="pokemon-card-tape" aria-hidden="true"></span>
                <span class="pokemon-card-number">#${String(pokemon.id).padStart(3, "0")}</span>
                <span class="pokemon-card-image-circle">
                    <img class="pokemon-card-image" src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
                </span>
                <span class="pokemon-card-name">${pokemon.name.toUpperCase()}</span>
                <span class="pokemon-card-types">${typeBadges}</span>
            </button>
        </li>
    `;
}

function getAbilities(pokemon) {
  return pokemon.abilities.map((entry) => entry.ability.name).join(", ");
}

function getStatRowTemplate(entry) {
  let percent = Math.round(entry.base_stat / MAX_STAT_VALUE * 100);
  return `
    <li class="stat-row">
      <span class="stat-name">${entry.stat.name.replace("-", " ")}</span>
      <span class="stat-value">${entry.base_stat}</span>
      <span class="stat-bar" aria-hidden="true"><span class="stat-bar-fill" style="width: ${percent}%"></span></span>
    </li>
  `;
}

function getStatsTemplate(pokemon) {
  return pokemon.stats.map((entry) => getStatRowTemplate(entry)).join("");
}

function getDialogContentTemplate(pokemon) {
  let mainType = pokemon.types[0].type.name;
  let typeBadges = getTypeBadgesTemplate(pokemon);
  return `
    
        <div class="dialog-card type-${mainType}" data-id="overlay-pokemon-name">

            <button class="dialog-close-button" data-id="close-dialog-button" type="button" aria-label="Close dialog" onclick="closeDialog()">
                <span aria-hidden="true">✕</span>
            </button>

            <header class="dialog-header">
                <span class="dialog-tape" aria-hidden="true"></span>
                <p class="dialog-number">#${String(pokemon.id).padStart(3, "0")}</p>
                <h2 class="dialog-name" id="dialog-pokemon-name">${pokemon.name.toUpperCase()}</h2>
                <div class="dialog-types">
                    <span class="dialog-types">${typeBadges}</span>
                </div>
                <span class="dialog-image-circle">
                    <img class="dialog-image" data-id="dialog-image" src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
                </span>
            </header>

            <div class="dialog-body">
                <!-- Tabs: the active one has aria-selected="true", the other panels have "hidden" -->
                <div class="dialog-tabs" role="tablist" aria-label="Pokemon details">
                    <button class="dialog-tab" id="tab-about" role="tab" type="button" aria-selected="true" aria-controls="panel-about" onclick="switchTab('about')">About</button>
                    <button class="dialog-tab" id="tab-stats" role="tab" type="button" aria-selected="false" aria-controls="panel-stats" onclick="switchTab('stats')">Base Stats</button>
                    <button class="dialog-tab" id="tab-evolution" role="tab" type="button" aria-selected="false" aria-controls="panel-evolution" onclick="switchTab('evolution')">Evolution</button>
                </div>

                <!-- About -->
                <section class="dialog-panel" id="panel-about" role="tabpanel" aria-labelledby="tab-about">
                    <dl class="about-list">
                        <div class="about-row"><dt>Height</dt><dd>${pokemon.height * 10} cm</dd></div>
                        <div class="about-row"><dt>Weight</dt><dd>${pokemon.weight / 10} kg</dd></div>
                        <div class="about-row"><dt>Abilities</dt><dd class="about-abilities">${getAbilities(pokemon)}</dd></div>
                    </dl>
                </section>

                <!-- Base stats: width of .stat-bar-fill in % (value / 255 * 100) -->
                <section class="dialog-panel" id="panel-stats" role="tabpanel" aria-labelledby="tab-stats" hidden>
                    <ul class="stat-list">
                        ${getStatsTemplate(pokemon)}
                    </ul>
                </section>

                <!-- Evolution: loaded only when this tab / the dialog is opened (lazy loading) -->
                <section class="dialog-panel" id="panel-evolution" role="tabpanel" aria-labelledby="tab-evolution" hidden>
                    <ul class="evolution-list" aria-label="Evolution chain">
                        <li class="evolution-item">
                            <img class="evolution-image" src="" alt="Bulbasaur">
                            <span class="evolution-name">BULBASAUR</span>
                        </li>
                    </ul>
                </section>
            </div>

            <div class="dialog-nav">
                <button class="dialog-nav-button" data-id="prev-button" type="button" aria-label="Previous Pokemon"><span aria-hidden="true">←</span></button>
                <button class="dialog-nav-button" data-id="next-button" type="button" aria-label="Next Pokemon"><span aria-hidden="true">→</span></button>
            </div>
          </div>


  `
}
