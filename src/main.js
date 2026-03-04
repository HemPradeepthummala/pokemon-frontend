const extractTypes = (types) => types.map((type) => type.type.name);

const extractStats = (stats, attributes) =>
  stats.forEach((stat) => {
    if (new Set(["hp", "attack", "defense", "speed"]).has(stat.stat.name)) {
      attributes[stat.stat.name] = stat.base_stat;
    }
  });

const extractAttributes = (data) => {
  const attributes = {};
  attributes.weight = data.weight;
  attributes.baseXp = data.base_experience;
  extractStats(data.stats, attributes);
  return attributes;
};

const getPokemonData = async ({ url }) => {
  const pokemon = {};
  const data = await (await fetch(url)).json();
  pokemon.id = data.id;
  pokemon.name = data.name;
  pokemon.types = extractTypes(data.types);
  pokemon.attributes = extractAttributes(data);
  pokemon.img = data.sprites.other.dream_world.front_default;
  return pokemon;
};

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
