// src/components/CharacterDetail.jsx
import React from 'react';

const CharacterDetail = ({ character }) => {
  if (!character) return null;

  return (
    <div style={{ border: '1px solid blue', margin: '10px', padding: '10px' }}>
      <h2>{character.name}</h2>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Type: {character.type || 'N/A'}</p>
      <p>Gender: {character.gender}</p>
      <p>Location: {character.location.name}</p>
    </div>
  );
};

export default CharacterDetail;
