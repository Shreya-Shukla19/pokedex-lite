import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PokemonList from './pages/PokemonList';

const App = () => (
  <BrowserRouter>
    <div className="app-shell">
      <header className="app-header">
        <span className="brand">Pokedex</span>
      </header>

      <Routes>
        <Route path="/" element={<PokemonList />} />
      </Routes>
    </div>
  </BrowserRouter>
);

export default App;
