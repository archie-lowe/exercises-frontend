import { useState, type FormEvent, type ChangeEvent } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import './ExerciseForm.css';

interface ExerciseFormProps {
  onExerciseCreated: () => void;
}

export function ExerciseForm({ onExerciseCreated }: ExerciseFormProps) {
  const { getAccessTokenSilently } = useAuth0();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    desc: '',
    tutorial: '',
    bp: 'chest', // default value
  });

  const bodyParts = [
    'chest',
    'arms',
    'shoulders',
    'legs',
    'back',
    'abs',
  ];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const { api } = await import('../services/api');
      const token = await getAccessTokenSilently()
      await api.createExercise(formData, token);
      
      // Reset form
      setFormData({
        name: '',
        desc: '',
        tutorial: '',
        bp: 'chest',
      });
      
      // Close modal and refresh exercises
      setIsOpen(false);
      onExerciseCreated();
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create exercise');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setIsOpen(false);
    setError(null);
    setFormData({
      name: '',
      desc: '',
      tutorial: '',
      bp: 'chest',
    });
  };

  return (
    <>
      <button 
        className="add-exercise-btn" 
        onClick={() => setIsOpen(true)}
      >
        + Add New Exercise
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Exercise</h2>
              <button className="close-btn" onClick={handleCancel}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="exercise-form">
              {error && <div className="form-error">{error}</div>}

              <div className="form-group">
                <label htmlFor="name">Exercise Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Bench Press"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bp">Body Part *</label>
                <select
                  id="bp"
                  name="bp"
                  value={formData.bp}
                  onChange={handleChange}
                  required
                >
                  {bodyParts.map(part => (
                    <option key={part} value={part}>
                      {part.charAt(0).toUpperCase() + part.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="desc">Description *</label>
                <textarea
                  id="desc"
                  name="desc"
                  value={formData.desc}
                  onChange={handleChange}
                  placeholder="Describe the exercise..."
                  rows={4}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="tutorial">Tutorial Link *</label>
                <input
                  type="url"
                  id="tutorial"
                  name="tutorial"
                  value={formData.tutorial}
                  onChange={handleChange}
                  placeholder="https://example.com/tutorial"
                  required
                />
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  className="cancel-btn" 
                  onClick={handleCancel}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating...' : 'Create Exercise'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}