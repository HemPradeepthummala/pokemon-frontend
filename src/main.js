import { getPokemonData } from "./pokemonData.js";

const createFragment = ([tag, attrs, ...content]) => {
  const element = document.createElement(tag);
  Object.entries(attrs).forEach(([key, val]) => element.setAttribute(key, val));

  if (!Array.isArray(content[0])) {
    element.textContent = content;
    return element;
  }

  const children = content.map(createFragment);
  element.append(...children);
  return element;
};

const establishGallery = async (urls) => {
  const pokemonsData = await Promise.all(
    urls.map(async (url) => await getPokemonData(url)),
  );
  const gallery = document.querySelector(".gallery");
};

const fetchPokemons = async (limit = 2) =>
  await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`).then(
    (data) => data.json(),
  );

window.onload = async () => {
  const pokemonsUrls = (await fetchPokemons()).results;
  await establishGallery(pokemonsUrls);
};
