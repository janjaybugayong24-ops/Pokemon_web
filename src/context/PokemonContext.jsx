import {
  createContext,
  useState,
  useContext,
  useEffect,
  Children,
} from "react";

const PokemonContext = createContext();

export const usePokemonContext = () => useContext(PokemonContext);

export const PokemonProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem("favorites");

    if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (pokemon) => {
    setFavorites((prev) => [...prev, pokemon]);
  };

  const removeFromFavorites = (pokemonId) => {
    setFavorites((prev) => prev.filter((pokemon) => pokemon.id !== pokemonId));
  };
  const isFavorites = (pokemonId) => {
    return favorites.some((pokemon) => pokemon.id === pokemonId);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorites,
  };

  return <PokemonContext value={value}>{children}</PokemonContext>;
};
