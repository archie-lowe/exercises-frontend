import type { Exercise } from '../types/exercise';
import './ExerciseCard.css';

interface ExerciseCardProps {
  exercise: Exercise;
}

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <div className="exercise-card">
      <h2 className="exercise-name">{exercise.name}</h2>
      <span className="exercise-bp">{exercise.bp}</span>
      <p className="exercise-desc">{exercise.desc}</p>
      <a 
        href={exercise.tutorial} 
        className="exercise-tutorial"
        target="_blank" 
        rel="noopener noreferrer"
      >
        View Tutorial →
      </a>
    </div>
  );
}