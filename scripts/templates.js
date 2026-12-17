function getPokemonCardTemplate(pokemon) {
    let mainType = pokemon.types[0].type.name;
    let typeBadges = "";
    for (let i = 0; i < pokemon.types.length; i++) {
        let typeName = pokemon.types[i].type.name;
        typeBadges += `<span class="type-badge type-${typeName}">${typeName}</span>`;
    }

    return `
        <li>
            <button class="pokemon-card type-${mainType}" type="button" data-pokemon-id="${pokemon.id}">
                <span class="pokemon-card-tape" aria-hidden="true"></span>
                <span class="pokemon-card-number">#${String(pokemon.id).padStart(3, "0")}</span>
                <span class="pokemon-card-image-circle">
                    <img class="pokemon-card-image" src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
                </span>
                <span class="pokemon-card-name">${pokemon.name}</span>
                <span class="pokemon-card-types">${typeBadges}</span>
            </button>
        </li>
    `;
}