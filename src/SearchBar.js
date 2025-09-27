import React, { useState } from 'react';

function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onSearch(input.trim());
      setInput('');
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city name (e.g., Mumbai, London, New York)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={loading}
        className="search-input"
      />
      <button
        type="submit"
        disabled={loading || !input.trim()}
        className="search-button"
      >
        🔍 Search
      </button>
    </form>
  );
}

export default SearchBar;
