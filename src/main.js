import { getPokemonData } from "./pokemonData.js";

const createImage = ({ img: imgUrl, name }) => {
  const imgElement = document.createElement("img");
  imgElement.src = imgUrl;
  imgElement.alt = `${name}'s image`;
  imgElement.classList.add("image");
  return imgElement;
};

const createImageContainer = (pokemon) => {
  const container = document.createElement("div");
  container.classList.add("img-container");
  const imgElement = createImage(pokemon);
  container.appendChild(imgElement);
  return container;
};

const createCardDivisions = (pokemon) => {
  const imgContainer = createImageContainer(pokemon);
  return [imgContainer];
};

const createPokemonCard = (pokemon) => {
  const cardContainer = document.createElement("div");
  cardContainer.classList.add("poke-card");
  cardContainer.id = `poke-${pokemon.id}`;
  const divisions = createCardDivisions(pokemon);
  cardContainer.append(...divisions);
  return cardContainer;
};

const establishGallery = async (urls) => {
  const pokemonsData = await Promise.all(
    urls.map(async (url) => await getPokemonData(url)),
  );
  const gallery = document.querySelector(".gallery");
  pokemonsData.forEach((pokemon) => {
    const card = createPokemonCard(pokemon);
    console.log(gallery);
    gallery.append(card);
  });
};

const fetchPokemons = async (limit = 2) =>
  await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`).then(
    (data) => data.json(),
  );

window.onload = async () => {
  const pokemonsUrls = (await fetchPokemons()).results;
  await establishGallery(pokemonsUrls);
};
