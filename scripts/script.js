const POKEMON_LIST_REF = document.getElementById("pokemon-list");
const PAGE_SIZE = 30;

let allPokemon = [];   // all names + URLs from API
let shownCount = 0;    // how many pokemon are already shown on main paige

async function init() {
    await loadAllPokemon();
    await showNextPokemon();
}

// Loads complete list once (Name + URL)
async function loadAllPokemon() {
    const url = "https://pokeapi.co/api/v2/pokemon/?limit=2000";

    try {
        const response = await fetch(url);
        const data = await response.json();
        allPokemon = data.results;
    } catch (error) {
        console.error(error);
    }
}

// Gets the details (images, types, ...) for one pokemon
async function getPokemonDetails(pokemonUrl) {
    try {
        const response = await fetch(pokemonUrl);
        return await response.json();
    } catch (error) {
        console.error(error);
    }
}

// Shows the next 30 Pokemon (also used for "Load more"-Button)
async function showNextPokemon() {
    let nextPokemon = allPokemon.slice(shownCount, shownCount + PAGE_SIZE);

    for (let i = 0; i < nextPokemon.length; i++) {
        let details = await getPokemonDetails(nextPokemon[i].url);
        POKEMON_LIST_REF.innerHTML += getPokemonCardTemplate(details);
    }

    shownCount += nextPokemon.length;
}
