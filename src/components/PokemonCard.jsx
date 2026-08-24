import "../css/PokemonCard.css";
import { usePokemonContext } from "../context/PokemonContext";

function PokemonCard({ pokemon }) {
  const { isFavorites, addToFavorites, removeFromFavorites } =
    usePokemonContext();

  const favorite = isFavorites(pokemon.id);

  function onFavoriteClick(e) {
    e.preventDefault();
    if (favorite) removeFromFavorites(pokemon.id);
    else addToFavorites(pokemon);
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            ♥
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h2>{pokemon.name}</h2>
        <h4>{pokemon.height}</h4>
        <h4>{pokemon.weight}</h4>
      </div>
    </div>
  );
}

export default PokemonCard;
