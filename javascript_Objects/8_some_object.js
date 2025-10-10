// H.	Use the same array and demonstrate a sample code using the some() method on the array.
const pokemons = [
  { name: "Bulbasaur", level: 30, region: "Kanto" },
  { name: "Torchic", level: 22, region: "Hoenn" },
  { name: "Piplup", level: 35, region: "Sinnoh" },
  { name: "Cyndaquil", level: 28, region: "Johto" },
  { name: "Oshawott", level: 33, region: "Unova" },
];

const hasLowLevelPokemon = pokemons.some((pokemon) => pokemon.level < 25);

console.log(
  "Is there any Pokemon with level less than 25?",
  hasLowLevelPokemon
);
