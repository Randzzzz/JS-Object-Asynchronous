// D.	Use the same array and demonstrate a sample code using the unshift() method on the array.
const pokemons = [
  { name: "Bulbasaur", level: 30, region: "Kanto" },
  { name: "Torchic", level: 22, region: "Hoenn" },
  { name: "Piplup", level: 35, region: "Sinnoh" },
  { name: "Cyndaquil", level: 28, region: "Johto" },
  { name: "Oshawott", level: 33, region: "Unova" },
];

pokemons.unshift(
  { name: "Froakie", level: 26, region: "Kalos" },
  { name: "Rowlet", level: 25, region: "Alola" }
);
console.log(pokemons);
