// src/components/Favorites.jsx
import React from 'react';

const Favorites = ({ favorites = [], onToggleFavorite }) => {
  return (
    <div style={{ marginTop: '20px', borderTop: '1px solid gray', paddingTop: '10px' }}>
      <h3>Favoritos</h3>
      {favorites.length === 0 ? (
        <p>No hay favoritos aún</p>
      ) : (
        favorites.map((character) => (
          <div key={character.id}>
            <span>{character.name}</span>
            <button onClick={() => onToggleFavorite(character)}>Quitar</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Favorites;
