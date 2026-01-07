// src/components/CharacterCard.jsx
import React from 'react';

const CharacterCard = ({ character, onClick, onToggleFavorite, isFavorite}) => {
  return (
    <div onClick={onClick} style={{ border: '1px solid black', margin: '5px', padding: '5px', cursor: 'pointer' }}>
      <h3>{character?.name}</h3>
      <img src={character?.image} alt={character?.name} width="100" />
      <p>Planet: {character?.location?.name}</p>
      <p> URL: {character?.url}</p>

      <button
        onClick={(e) => {
          e.stopPropagation(); // evita que se seleccione el personaje
          onToggleFavorite(character);
        }}
        style={{
          marginTop: '8px',padding: '4px 6px',
          backgroundColor: isFavorite ? '#ff4d4f' : '#eee',
          color: isFavorite ? '#fff' : '#000',
        }}
      >
        {isFavorite ? 'Remove favourite' : 'Add favourite'}
      </button>
    </div>
  );
};

export default CharacterCard;