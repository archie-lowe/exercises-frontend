import type { Exercise } from '../types/exercise';

const API_BASE_URL = 'http://localhost:3000/v1';

export const api = {
  getExercises: async (query?: string, token?: string): Promise<Exercise[]> => {
    try {
      const url = query 
        ? `${API_BASE_URL}/exercises?q=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/exercises`;

      const headers: HeadersInit = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      
      const response = await fetch(url, { headers });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching exercises:', error);
      throw error;
    }
  },

  createExercise: async (
    exercise: {
      name: string;
      desc: string;
      tutorial: string;
      bp: string;
    },
    token?: string
  ): Promise<Exercise> => {
    try {
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      
      const response = await fetch(`${API_BASE_URL}/exercises`, {
        method: 'POST',
        headers,
        body: JSON.stringify(exercise),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error_description || 'Failed to create exercise');
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating exercise:', error);
      throw error;
    }
  },
};