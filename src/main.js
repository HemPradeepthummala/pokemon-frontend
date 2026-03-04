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

/* 
  div poke-card
  |- div .img-container
  | |- img .image src:url
  |- div .details
  | |- div .meta
  | | |- h2 .title ("nameVar")
  | | |- div .type
  | | | |- span (.poketype) // there can be many pokemon types
  | |- div .attribute // there exists of 6 attributes
  | | |- p .stat (attrHeading)
  | | |- p .val (attrVal)
*/

const generateCardLayout = (pokemon) => {
  const typeElements = pokemon.types.map((type) => [
    "span",
    { class: type.toLowerCase() },
    type,
  ]);
  const attributeElements = Object.entries(pokemon.attributes).map(
    ([key, val]) => [
      "div",
      { class: "attribute" },
      ["p", { class: "stat" }, key],
      ["p", { class: "value" }, val || 0],
    ],
  );
  const pokeCardLayout = [
    "div",
    { class: "poke-card", id: pokemon.id },
    [
      "div",
      { class: "img-container" },
      ["img", { class: "image", src: pokemon.img || "" }, ""],
    ],
    [
      "div",
      { class: "details" },
      [
        "div",
        { class: "meta" },
        ["h2", { class: "title" }, pokemon.name],
        ["div", { class: "type" }, ...typeElements],
      ],
      ...attributeElements,
    ],
  ];
  return pokeCardLayout;
};

const establishGallery = async (urls) => {
  const allPokemonData = await Promise.all(
    urls.map(async (url) => await getPokemonData(url)),
  );
  const layoutedCards = allPokemonData.map(generateCardLayout);
  const gallery = document.querySelector(".gallery");
  for (const cardLayout of layoutedCards) {
    gallery.appendChild(createFragment(cardLayout));
  }
};

const fetchPokemons = async (limit = 2) =>
  await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`).then(
    (data) => data.json(),
  );

window.onload = async () => {
  const pokemonsUrls = (await fetchPokemons()).results;
  await establishGallery(pokemonsUrls);
};
