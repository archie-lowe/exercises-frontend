import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { ExerciseList } from './components/ExerciseList';
import { ExerciseForm } from './components/ExerciseForm'; // ADD THIS
import { api } from './services/api';
import type { Exercise } from './types/exercise';
import './App.css';

function App() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentQuery, setCurrentQuery] = useState<string>(''); // ADD THIS to track current search

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async (query?: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const data = await api.getExercises(query);
      setExercises(data);
      setCurrentQuery(query || ''); // ADD THIS
    } catch (err) {
      setError('Failed to load exercises. Make sure your API is running on http://localhost:3000');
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

  // ADD THIS - Refresh exercises after creating new one
  const handleExerciseCreated = () => {
    fetchExercises(currentQuery);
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

        {/* ADD THIS FORM COMPONENT */}
        <ExerciseForm onExerciseCreated={handleExerciseCreated} />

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