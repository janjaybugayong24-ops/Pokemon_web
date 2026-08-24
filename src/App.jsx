import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import "./css/App.css";
import { PokemonProvider } from "./context/PokemonContext";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <PokemonProvider>
      <div>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </PokemonProvider>
  );
}

export default App;
