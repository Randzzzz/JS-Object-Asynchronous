// I.	Use the same array and demonstrate a sample code using the every() method on the array.
const pokemons = [
  { name: "Bulbasaur", level: 30, region: "Kanto" },
  { name: "Torchic", level: 22, region: "Hoenn" },
  { name: "Piplup", level: 35, region: "Sinnoh" },
  { name: "Cyndaquil", level: 28, region: "Johto" },
  { name: "Oshawott", level: 33, region: "Unova" },
];

const checkPokemonLevel = pokemons.every((pokemon) => pokemon.level > 30);

console.log("Are all Pokemon levels above 30?", checkPokemonLevel);
