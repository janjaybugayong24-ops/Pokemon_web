import "../css/Favorites.css";
import { usePokemonContext } from "../context/PokemonContext";
import PokemonCard from "../components/PokemonCard";
function Favorites() {
  const { favorites } = usePokemonContext();
  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your favorites</h2>
        <div className="movies-grid">
          {favorites.map((pokemon) => (
            <PokemonCard pokemon={pokemon} key={pokemon.id ?? pokemon.url} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="favorites-empty">
        <h2>No Favorite Pokeomn yet</h2>
        <p>Start adding Pokemon to your favorites and they will appear here!</p>
      </div>
    </>
  );
}

export default Favorites;
