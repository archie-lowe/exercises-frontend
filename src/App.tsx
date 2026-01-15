import { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import LoginButton from './LoginButton';
import LogoutButton from './LogoutButton';
import Profile from './Profile';
import { SearchBar } from './components/SearchBar';
import { ExerciseList } from './components/ExerciseList';
import { ExerciseForm } from './components/ExerciseForm';
import { api } from './services/api';
import type { Exercise } from './types/exercise';
import './App.css';

function App() {
  // Auth0 state - ADD getAccessTokenSilently
  const { 
    isAuthenticated, 
    isLoading: isAuthLoading, 
    error: authError,
    getAccessTokenSilently  // ADD THIS
  } = useAuth0();
  
  // Exercise state
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isExercisesLoading, setIsExercisesLoading] = useState(false);
  const [exercisesError, setExercisesError] = useState<string | null>(null);
  const [currentQuery, setCurrentQuery] = useState<string>('');

  // Fetch exercises when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchExercises();
    }
  }, [isAuthenticated]);

  const fetchExercises = async (query?: string) => {
    try {
      setIsExercisesLoading(true);
      setExercisesError(null);
      
      // Get token if authenticated
      let token: string | undefined;
      if (isAuthenticated) {
        try {
          token = await getAccessTokenSilently();
          console.log(token);
        } catch (err) {
          console.error('Failed to get token:', err);
          // Continue without token if it fails
        }
      }
      
      // Pass token to API
      const data = await api.getExercises(query, token);
      setExercises(data);
      setCurrentQuery(query || '');
    } catch (err) {
      setExercisesError('Failed to load exercises. Make sure your API is running on http://localhost:3000');
      console.error('Error:', err);
    } finally {
      setIsExercisesLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    fetchExercises(query);
  };

  const handleClear = () => {
    fetchExercises();
  };

  const handleExerciseCreated = () => {
    fetchExercises(currentQuery);
  };

  // Auth0 loading state
  if (isAuthLoading) {
    return (
      <div className="app-container">
        <div className="loading-state">
          <div className="loading-text">Loading...</div>
        </div>
      </div>
    );
  }

  // Auth0 error state
  if (authError) {
    return (
      <div className="app-container">
        <div className="error-state">
          <div className="error-title">Oops!</div>
          <div className="error-message">Something went wrong</div>
          <div className="error-sub-message">{authError.message}</div>
        </div>
      </div>
    );
  }

  // Not authenticated - show login
  if (!isAuthenticated) {
    return (
      <div className="app-container">
        <div className="main-card-wrapper">
          <img 
            src="https://cdn.auth0.com/quantum-assets/dist/latest/logos/auth0/auth0-lockup-en-ondark.png" 
            alt="Auth0 Logo" 
            className="auth0-logo"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <h1 className="main-title">Welcome to Exercise Finder</h1>
          
          <div className="action-card">
            <p className="action-text">Get started by signing in to your account</p>
            <LoginButton />
          </div>
        </div>
      </div>
    );
  }

  // Authenticated - show exercise finder
  return (
    <div className="app">
      <div className="container">
        {/* Header with profile and logout */}
        <header className="header">
          <div className="header-content">
            <div className="header-left">
              <h1>🏋️ Exercise Finder</h1>
              <p className="subtitle">Find the perfect workout for your fitness goals</p>
            </div>
            <div className="header-right">
              <div className="profile-section">
                <Profile />
              </div>
              <LogoutButton />
            </div>
          </div>
        </header>

        {/* Exercise finder interface */}
        <SearchBar 
          onSearch={handleSearch}
          onClear={handleClear}
          isLoading={isExercisesLoading}
        />

        <ExerciseForm onExerciseCreated={handleExerciseCreated} />

        <ExerciseList 
          exercises={exercises}
          isLoading={isExercisesLoading}
          error={exercisesError}
        />
      </div>
    </div>
  );
}

export default App;