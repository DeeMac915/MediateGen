import api from './api';

export interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  inhale: number;
  hold: number;
  exhale: number;
  holdEmpty?: number;
  cycles: number;
}

// Description: Get available breathing patterns
// Endpoint: GET /api/breathing/patterns
// Request: {}
// Response: { patterns: Array<BreathingPattern> }
export const getBreathingPatterns = () => {
  console.log('Fetching breathing patterns...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        patterns: [
          {
            id: '4-7-8',
            name: '4-7-8 Breathing',
            description: 'A powerful technique for relaxation and sleep',
            benefits: ['Reduces anxiety', 'Promotes sleep', 'Calms nervous system'],
            inhale: 4,
            hold: 7,
            exhale: 8,
            cycles: 4
          },
          {
            id: 'box-breathing',
            name: 'Box Breathing',
            description: 'Equal counts for all phases, like drawing a box',
            benefits: ['Improves focus', 'Reduces stress', 'Enhances performance'],
            inhale: 4,
            hold: 4,
            exhale: 4,
            holdEmpty: 4,
            cycles: 6
          },
          {
            id: 'simple-4-4',
            name: 'Simple 4-4',
            description: 'Basic breathing pattern for beginners',
            benefits: ['Easy to learn', 'Calms mind', 'Improves awareness'],
            inhale: 4,
            hold: 0,
            exhale: 4,
            cycles: 8
          }
        ]
      });
    }, 300);
  });
};