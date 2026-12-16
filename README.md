# Pokedex Light

![Pokedex Light screenshot showing Pokemon cards](screenshots/pokedex.png)

> 🚧 **Status: work in progress.** This project is not finished yet and still changes regularly.

A small Pokedex that loads Pokemon from the [PokeAPI](https://pokeapi.co/) and shows them as cards with their image, number and types.

> This project is part of my studies for the **"Ausbildung zum Fachinformatiker für Anwendungsentwicklung"** (vocational training as an IT specialist for application development).

## Features

- Loads the Pokemon list from the PokeAPI
- Shows 30 Pokemon at a time, more can be added with the "Load more" button
- Each card shows the Pokemon's number, image, name and type badges
- Card color depends on the Pokemon's type

More features will be added.

## Built with

- HTML
- CSS
- JavaScript (vanilla, `fetch` and `async/await`)

## Getting started

No build step or installation needed.

1. Clone or download this repository
2. Open `index.html` in your browser

An internet connection is required, because the data comes from the PokeAPI.

## Project structure

```
Pokedex/
├── index.html
├── scripts/
│   ├── script.js      # fetching data and loading more Pokemon
│   └── templates.js   # HTML template for a Pokemon card
├── styles/
│   └── style.css
└── screenshots/
    └── pokedex.png
```

## Credits

Pokemon data and images are provided by the [PokeAPI](https://pokeapi.co/). Pokemon is a trademark of Nintendo, Game Freak and Creatures Inc. This is a non-commercial learning project.
