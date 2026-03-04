const extractTypes = (types) => types.map((type) => type.type.name);
const extractAttributes = (data) => {
  const attributes = {};
  attributes.weight = data.weight;
  attributes.baseXp = data.base_experience;
  attributes
}

const getPokemonData = async ({ url }) => {
  const pokemon = {};
  const data = await fetch(url);
  pokemon.id = data.id;
  pokemon.name = data.name;
  pokemon.types = extractTypes(data.types);
  pokemon.attributes = extractAttributes(data);
};

const establishGallery = async (urls) => {
  const pokemonsData = urls.map(getPokemonData);
};

const fetchPokemons = async (limit = 2) =>
  await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=0`)
    .then((data) => data.results);

window.onload = async () => {
  const pokemonsUrls = await fetchPokemons();
  await establishGallery(pokemonsUrls);
};
