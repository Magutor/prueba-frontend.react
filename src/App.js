// src/App.js // Se importan los componentes y hooks necesarios
import React, { useState, useEffect } from 'react';
import CharacterList from './components/CharacterList';
import CharacterCard from './components/CharacterCard';
import CharacterDetail from './components/CharacterDetail';
import SearchFilters from './components/SearchFilters';
import Favorites from './components/Favorites';

function App() {
  // Estados principales
  const [characters, setCharacters] = useState([]); // guarda los personajes traidos de la API
  const [selectedCharacter, setSelectedCharacter] = useState(null); // persona seleccionado
  const [filters, setFilters] = useState({ name: '', species: '', location: '' }); // filtros de búsqueda
  const [favorites, setFavorites] = useState([]); // personajes que se marcan como favoritos

  // Fetch inicial de personajes
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await fetch('https://rickandmortyapi.com/api/character'); //Llamada a la API
        const data = await res.json();
        setCharacters(data.results); // Guarda los personajes en "Characters"
      } catch (error) { // Maneja posibles errores
        console.error('Error fetching characters:', error);
      }
    };
    fetchCharacters();
  }, []);

  // Callback para seleccionar un personaje. Permite a la App saber qué personaje se está seleccionando
  const handleSelectCharacter = (character) => {setSelectedCharacter(character);
  };

  // Callback para actualizar filtros
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Callback para añadir/quitar favoritos
  const handleToggleFavorite = (character) => {
    setFavorites((prev) =>
      prev.includes(character)
        ? prev.filter((c) => c.id !== character.id)
        : [...prev, character]
    );
  };

  // --- FILTRADO FUNCIONAL ---
  const filteredCharacters = characters.filter((char) => {
    const nameMatch = char.name.toLowerCase().includes(filters.name.toLowerCase());
    const speciesMatch = char.species.toLowerCase().includes(filters.species.toLowerCase());
    const locationMatch = char.location.name.toLowerCase().includes(filters.location.toLowerCase());

    return nameMatch && speciesMatch && locationMatch;
  });

  // Renderizado principal
  return (
    <div className="App" >
      <h1  style={{ padding: '20px',textAlign: 'center' }}>
        Rick & Morty Characters</h1>

      {/* Filtros */}
      <SearchFilters filters={filters} onChange={handleFiltersChange} />

 {/* Lista de personajes filtrados */}
      <CharacterList
        characters={filteredCharacters}
        onSelectCharacter={handleSelectCharacter}
        onToggleFavorite={handleToggleFavorite} // si quieres marcar favoritos desde la lista
        favorites={favorites}
      />

      {/* Detalle del personaje seleccionado */}
      {selectedCharacter && (
        <CharacterDetail character={selectedCharacter} />
      )}

      {/* Favoritos */}
      <Favorites favorites={favorites} onToggleFavorite={handleToggleFavorite} />
    </div>
  );
}

export default App;
