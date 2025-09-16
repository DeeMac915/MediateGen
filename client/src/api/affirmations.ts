import api from './api';

export interface Affirmation {
  _id: string;
  text: string;
  category: string;
  backgroundImage: string;
  isFavorite?: boolean;
}

export interface AffirmationCategory {
  id: string;
  name: string;
  description: string;
  color: string;
}

// Description: Get affirmation categories
// Endpoint: GET /api/affirmations/categories
// Request: {}
// Response: { categories: Array<AffirmationCategory> }
export const getAffirmationCategories = () => {
  console.log('Fetching affirmation categories...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        categories: [
          {
            id: 'self-love',
            name: 'Self-Love',
            description: 'Embrace and appreciate yourself',
            color: 'bg-pink-100 text-pink-800'
          },
          {
            id: 'confidence',
            name: 'Confidence',
            description: 'Build inner strength and self-assurance',
            color: 'bg-orange-100 text-orange-800'
          },
          {
            id: 'peace',
            name: 'Peace',
            description: 'Find tranquility and inner calm',
            color: 'bg-blue-100 text-blue-800'
          },
          {
            id: 'gratitude',
            name: 'Gratitude',
            description: 'Cultivate appreciation and thankfulness',
            color: 'bg-green-100 text-green-800'
          },
          {
            id: 'strength',
            name: 'Strength',
            description: 'Discover your inner power and resilience',
            color: 'bg-purple-100 text-purple-800'
          }
        ]
      });
    }, 300);
  });
};

// Description: Get affirmations by category
// Endpoint: GET /api/affirmations
// Request: { category?: string }
// Response: { affirmations: Array<Affirmation> }
export const getAffirmations = (category?: string) => {
  console.log('Fetching affirmations for category:', category);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        affirmations: [
          {
            _id: 'aff_1',
            text: 'I am worthy of love and respect, starting with my own.',
            category: 'self-love',
            backgroundImage: '/images/affirmations/self-love-1.jpg',
            isFavorite: false
          },
          {
            _id: 'aff_2',
            text: 'I trust in my abilities and embrace new challenges with confidence.',
            category: 'confidence',
            backgroundImage: '/images/affirmations/confidence-1.jpg',
            isFavorite: true
          },
          {
            _id: 'aff_3',
            text: 'Peace flows through me like a gentle river, washing away all worries.',
            category: 'peace',
            backgroundImage: '/images/affirmations/peace-1.jpg',
            isFavorite: false
          },
          {
            _id: 'aff_4',
            text: 'I am grateful for this moment and all the beauty it contains.',
            category: 'gratitude',
            backgroundImage: '/images/affirmations/gratitude-1.jpg',
            isFavorite: false
          },
          {
            _id: 'aff_5',
            text: 'I have the strength to overcome any obstacle in my path.',
            category: 'strength',
            backgroundImage: '/images/affirmations/strength-1.jpg',
            isFavorite: true
          },
          {
            _id: 'aff_6',
            text: 'I choose to see the good in myself and others.',
            category: 'self-love',
            backgroundImage: '/images/affirmations/self-love-2.jpg',
            isFavorite: false
          }
        ].filter(aff => !category || aff.category === category)
      });
    }, 400);
  });
};

// Description: Toggle affirmation favorite status
// Endpoint: POST /api/affirmations/:id/favorite
// Request: { isFavorite: boolean }
// Response: { success: boolean, affirmation: Affirmation }
export const toggleAffirmationFavorite = (affirmationId: string, isFavorite: boolean) => {
  console.log('Toggling favorite for affirmation:', affirmationId, isFavorite);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        affirmation: {
          _id: affirmationId,
          text: 'Updated affirmation text',
          category: 'self-love',
          backgroundImage: '/images/affirmations/self-love-1.jpg',
          isFavorite
        }
      });
    }, 300);
  });
};

// Description: Get daily affirmation
// Endpoint: GET /api/affirmations/daily
// Request: {}
// Response: { affirmation: Affirmation }
export const getDailyAffirmation = () => {
  console.log('Fetching daily affirmation...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        affirmation: {
          _id: 'daily_aff',
          text: 'Today I choose to embrace all possibilities with an open heart.',
          category: 'confidence',
          backgroundImage: '/images/affirmations/daily.jpg',
          isFavorite: false
        }
      });
    }, 300);
  });
};