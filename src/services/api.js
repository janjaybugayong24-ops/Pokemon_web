export const getAllPokemons = async () => {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon");
  const data = await response.json();

  const pokemonDetails = await Promise.all(
    data.results.map(async (pokemon) => {
      const response = await fetch(pokemon.url);
      return await response.json();
    }),
  );
  return pokemonDetails;
};

export const searchPokemon = async (pokemonName) => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(pokemonName)}`,
  );
  const data = await response.json();
  const id = data.id;
  console.log("ID: ", id);
  return [data];
};

/*
async: A keyword placed before a function to turn it into an asynchronous function. This tells JavaScript that the function will handle operations that take time, and it unlocks the ability to use await inside it.

await: A keyword used to pause/wait the execution of an async function until a asynchronous operation (like fetching data from the internet) finishes and returns its result, instead of moving on immediately.

Promise.all(): A JavaScript method that takes an array of multiple promises, runs them all at the same time (in parallel), and waits until every single one of them is finished before returning the final combined results in an array.
*/
