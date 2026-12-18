const POKEMON_LIST_REF = document.getElementById("pokemon-list");
const LOADING_INDICATOR_REF = document.getElementById("loading-indicator");
const LOAD_MORE_BUTTON_REF = document.getElementById("load-more-button");
const SEARCH_INPUT_REF = document.getElementById("searchbar");
const SEARCH_MESSAGE_REF = document.getElementById("search-message");
const DIALOG_REF = document.getElementById("dialog");
const PAGE_SIZE = 30;
const MAX_SEARCH_RESULTS = 40;
const MAX_STAT_VALUE = 255;

let allPokemon = []; // all names + URLs from API
let pokemonCache = {}; // details of already loaded pokemon, key = URL
let evolutionCache = {}; // already loaded evolutions
let shownCount = 0; // how many pokemon are already shown on main paige
let isLoading = false; // true while pokemon are being fetched
let currentPokemonId = null; // id of the pokemon shown in the dialog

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
    if (pokemonCache[pokemonUrl]) return pokemonCache[pokemonUrl];
    try {
        const response = await fetch(pokemonUrl);
        const details = await response.json();
        pokemonCache[pokemonUrl] = details;
        return details;
    } catch (error) {
        console.error(error);
    }
}

// Shows the next 30 Pokemon (also used for "Load more"-Button)
async function showNextPokemon() {
    if (isLoading) return;
    setLoading(true);

    try {
        let nextPokemon = allPokemon.slice(shownCount, shownCount + PAGE_SIZE);
        let requests = nextPokemon.map((pokemon) =>
            getPokemonDetails(pokemon.url),
        );
        let detailsList = await Promise.all(requests);

        renderPokemonCards(detailsList);
        shownCount += nextPokemon.length;
    } finally {
        setLoading(false);
    }
}

function renderPokemonCards(detailsList) {
    for (let i = 0; i < detailsList.length; i++) {
        if (detailsList[i] != undefined) {
            POKEMON_LIST_REF.innerHTML += getPokemonCardTemplate(
                detailsList[i],
            );
        }
    }
}

// Shows/hides the loading indicator and blocks the "Load more"-Button meanwhile
function setLoading(loading) {
    isLoading = loading;
    LOADING_INDICATOR_REF.hidden = !loading;
    LOAD_MORE_BUTTON_REF.disabled = loading;
}

// Called when the search form is submitted (button click or Enter)
function search(event) {
    event.preventDefault();
    if (isLoading) return;
    let input = SEARCH_INPUT_REF.value.trim().toLowerCase();
    SEARCH_MESSAGE_REF.innerHTML = "";

    if (input.length === 0) return resetPokemonList();
    if (input.length < 3) {
        SEARCH_MESSAGE_REF.innerHTML = getSearchHintTemplate();
        return;
    }
    showSearchResults(findPokemonByName(input));
}

function findPokemonByName(input) {
    let matches = allPokemon.filter((pokemon) => pokemon.name.includes(input));
    return matches.slice(0, MAX_SEARCH_RESULTS);
}

async function showSearchResults(searchList) {
    setLoading(true);
    try {
        let requests = searchList.map((pokemon) =>
            getPokemonDetails(pokemon.url),
        );
        let detailsList = await Promise.all(requests);

        POKEMON_LIST_REF.innerHTML = "";
        LOAD_MORE_BUTTON_REF.hidden = true;
        if (detailsList.length < 1) {
            SEARCH_MESSAGE_REF.innerHTML = getNotFoundTemplate();
        }
        renderPokemonCards(detailsList);
    } finally {
        setLoading(false);
    }
}

// Logo click: clears the search and shows the first Pokemon again
function goToStartPage(event) {
    event.preventDefault();
    if (isLoading) return;
    SEARCH_INPUT_REF.value = "";
    SEARCH_MESSAGE_REF.innerHTML = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
    resetPokemonList();
}

// Back to the normal list (empty search field)
async function resetPokemonList() {
    POKEMON_LIST_REF.innerHTML = "";
    shownCount = 0;
    LOAD_MORE_BUTTON_REF.hidden = false;
    await showNextPokemon();
}

function openDialog(id) {
    let pokemon = Object.values(pokemonCache).find((pokemon) => pokemon.id === id);
    if (!pokemon) return;

    currentPokemonId = id;
    DIALOG_REF.innerHTML = getDialogContentTemplate(pokemon);
    if (!DIALOG_REF.open) DIALOG_REF.showModal();
}

// Prev/next arrows: step = -1 (previous) or 1 (next), goes around at the ends
function showAdjacentPokemon(step) {
    let ids = getShownPokemonIds();
    let index = ids.indexOf(currentPokemonId);
    let newIndex = (index + step + ids.length) % ids.length;

    openDialog(ids[newIndex]);
    let buttonName = step < 0 ? "prev-button" : "next-button";
    document.getElementById(buttonName).focus();
}

// IDs of the cards that are currently shown in the list (also fits to search results)
function getShownPokemonIds() {
    let cards = POKEMON_LIST_REF.querySelectorAll("[data-pokemon-id]");
    return Array.from(cards).map((card) => Number(card.dataset.pokemonId));
}

function closeDialog() {
    DIALOG_REF.close();
}

function closeOnBackdrop(event) {
    if (event.target === DIALOG_REF) closeDialog();
}

function switchTab(name) {
    let tabNames = ["about", "stats", "evolution"];

    for (let i = 0; i < tabNames.length; i++) {
        let isActive = tabNames[i] === name;
        document.getElementById("tab-" + tabNames[i]).setAttribute("aria-selected", isActive);
        document.getElementById("panel-" + tabNames[i]).hidden = !isActive;
    }
}