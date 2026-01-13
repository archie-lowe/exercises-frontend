import type { Exercise } from '../types/exercise';

const API_BASE_URL = 'http://localhost:3000/v1';

export const api = {
  getExercises: async (query?: string): Promise<Exercise[]> => {
    try {
      const url = query 
        ? `${API_BASE_URL}/exercises?q=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/exercises`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching exercises:', error);
      throw error;
    }
  },
};