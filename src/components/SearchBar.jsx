import React, { useState, useRef } from 'react';
import { useTaskContext } from '../context/TaskContext';

function SearchBar() {
  const [query, setQuery] = useState('');
  const searchInputRef = useRef(null); // useRef for search input
  const { setSearchQuery } = useTaskContext();

  function handleSearch(e) {
    const searchValue = e.target.value;
    setQuery(searchValue);
    setSearchQuery(searchValue); // Update context with search query
  }

  return (
    <div>
      <input
        ref={searchInputRef}
        type="text"
        placeholder="Search tasks..."
        value={query}
        onChange={handleSearch}
      />
    </div>
  );
}

export default SearchBar;