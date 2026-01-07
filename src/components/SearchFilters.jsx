// src/components/SearchFilters.jsx
import React from 'react';

const SearchFilters = ({ filters, onChange }) => {
  return (
    <div style={{ marginBottom: '20px', gap: '12px', justifyContent: 'center', display: 'flex' }}>
      <input
        type="text"
        placeholder="Name"
        value={filters.name}
        onChange={(e) => onChange({ ...filters, name: e.target.value })}
      />
       <input
        type="text"
        placeholder="species"
        value={filters.species}
        onChange={(e) => onChange({ ...filters, species: e.target.value })}
      />
      <input
        type="text"
        placeholder="Location"
        value={filters.location}
        onChange={(e) => onChange({ ...filters, location: e.target.value })}
      />
    </div>
  );
};

export default SearchFilters;
