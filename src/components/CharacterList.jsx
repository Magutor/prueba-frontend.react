// src/components/CharacterList.jsx
import React from 'react';
import CharacterCard from './CharacterCard';

const CharacterList = ({ characters = [], onSelectCharacter, onToggleFavorite, favorites = [], selectedCharacter}) => {
  // 'characters': Lista los personajes desde app.js
  // 'onSelectCharacter': función que se llama cuando el usuario hace click en un personaje.
  // 'onToggleFavorite': función para añadir/quitar favoritos
  // 'favorites': lista de personajes favoritos
  // 'selectedCharacter': personaje actualmente seleccionado
  if (characters.length === 0) {
    return <p>No hay personajes que mostrar</p>;
  }

  return (
    <div
      className="character-list"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        justifyContent: 'center',
      }}
    >
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          onClick={() => onSelectCharacter(character)}
          onToggleFavorite={onToggleFavorite} // función para favoritos
          isFavorite={favorites.some(fav => fav.id === character.id)} // verifica si es favorito
          isSelected={selectedCharacter?.id === character.id} // resaltar selección
        />
      ))}
    </div>
  );
};

export default CharacterList;
