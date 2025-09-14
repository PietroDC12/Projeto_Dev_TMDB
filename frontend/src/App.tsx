import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Details from './pages/Details';
import Favorites from './pages/Favorites';
import Repair from './components/Repair';
import './App.css'

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/series" element={<Repair />} />
        <Route path="/filmes" element={<Repair />} />
        <Route path="/novidades" element={<Repair />} />
        <Route path="/login" element={<Repair />} />
        <Route path="/registro" element={<Repair />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
