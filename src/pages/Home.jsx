import PokemonCard from "../components/PokemonCard";
import { getAllPokemons, searchPokemon } from "../services/api";
import { useState, useEffect } from "react";
import "../css/Home.css";
function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const [pokemons, setPokemon] = useState([]);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        const pokemons = await getAllPokemons();
        setPokemon(pokemons);
      } catch (err) {
        console.log(err);
        setError("Failed to load pokemons...");
      } finally {
        setLoading(false);
      }
    };
    loadPokemon();
  }, []);

  const handSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const searchResult = await searchPokemon(searchQuery);
      setPokemon(searchResult);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="home">
        <form onSubmit={handSearch} className="search-form">
          <input
            type="text"
            placeholder="Search for pokemon..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="movies-grid">
            {pokemons.map(
              (pokemon) =>
                pokemon.name
                  .toLowerCase()
                  .startsWith(searchQuery.toLowerCase()) && (
                  <PokemonCard
                    pokemon={pokemon}
                    key={pokemon.url ?? pokemon.id}
                  />
                ),
            )}
          </div>
        )}
      </div>
    </>
  );
}
export default Home;
