import { ExerciseCard } from './ExerciseCard';
import type { Exercise } from '../types/exercise';
import './ExerciseList.css';

interface ExerciseListProps {
  exercises: Exercise[];
  isLoading: boolean;
  error: string | null;
}

export function ExerciseList({ exercises, isLoading, error }: ExerciseListProps) {
  if (isLoading) {
    return <div className="loading">Loading exercises...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (exercises.length === 0) {
    return (
      <div className="no-results">
        <h2>No exercises found</h2>
        <p>Try a different search term or show all exercises</p>
      </div>
    );
  }

  return (
    <div className="exercise-list">
      {exercises.map((exercise) => (
        <ExerciseCard key={exercise._id} exercise={exercise} />
      ))}
    </div>
  );
}