// G.	Use the same array and demonstrate a sample code using the reduce() method on the array.
const pokemons = [
  { name: "Bulbasaur", level: 30, region: "Kanto" },
  { name: "Torchic", level: 22, region: "Hoenn" },
  { name: "Piplup", level: 35, region: "Sinnoh" },
  { name: "Cyndaquil", level: 28, region: "Johto" },
  { name: "Oshawott", level: 33, region: "Unova" },
];

const sumPokemonLevels = pokemons.reduce(
  (accumulator, pokemon) => accumulator + pokemon.level,
  0
);

console.log("Total Level of all Starter Pokemon:", sumPokemonLevels);
