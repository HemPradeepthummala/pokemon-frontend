import { getPokemonData } from "./pokemonData.js";

const establishGallery = async (urls) => {
  const pokemonsData = urls.map(getPokemonData);
};

const fetchPokemons = async (limit = 2) =>
  await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`).then(
    (data) => data.json(),
  );

window.onload = async () => {
  const pokemonsUrls = (await fetchPokemons()).results;
  await establishGallery(pokemonsUrls);
};
