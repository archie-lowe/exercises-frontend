import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { ExerciseList } from './components/ExerciseList';
import { api } from './services/api';
import type { Exercise } from './types/exercise';
import './App.css';

function App() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async (query?: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const data = await api.getExercises(query);
      setExercises(data);
    } catch (err) {
      setError(`No exercises found for search "${query}"`);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    fetchExercises(query);
  };

  const handleClear = () => {
    fetchExercises();
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🏋️ Exercise Finder</h1>
          <p className="subtitle">Find the perfect workout for your fitness goals</p>
        </header>

        <SearchBar 
          onSearch={handleSearch}
          onClear={handleClear}
          isLoading={isLoading}
        />

        <ExerciseList 
          exercises={exercises}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </div>
  );
}

export default App;