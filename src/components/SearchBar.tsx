import { useState, type FormEvent, type ChangeEvent } from 'react';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onClear: () => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, onClear, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search exercises (e.g., chest, arms)..."
        className="search-input"
        disabled={isLoading}
      />
      <button 
        type="submit" 
        className="search-btn"
        disabled={isLoading}
      >
        {isLoading ? 'Searching...' : 'Search'}
      </button>
      <button 
        type="button" 
        onClick={handleClear}
        className="clear-btn"
        disabled={isLoading}
      >
        Show All
      </button>
    </form>
  );
}