import api from './api';

export interface MeditationGoal {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface VoiceOption {
  id: string;
  name: string;
  tone: string;
  previewUrl: string;
}

export interface BackgroundSound {
  id: string;
  name: string;
  category: string;
  previewUrl: string;
}

export interface MeditationPreset {
  _id: string;
  title: string;
  duration: number;
  goal: string;
  description: string;
  audioUrl: string;
  thumbnail: string;
  isPopular: boolean;
}

export interface CustomMeditation {
  _id: string;
  title: string;
  goal: string;
  duration: number;
  voice: string;
  backgroundSound: string;
  audioUrl: string;
  createdAt: string;
}

export interface CreateMeditationRequest {
  goal: string;
  duration: number;
  voice: string;
  tone: string;
  backgroundSound: string;
  backgroundVolume: number;
}

// Description: Get available meditation goals
// Endpoint: GET /api/meditation/goals
// Request: {}
// Response: { goals: Array<MeditationGoal> }
export const getMeditationGoals = () => {
  console.log('Fetching meditation goals...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        goals: [
          {
            id: 'stress-relief',
            name: 'Stress Relief',
            description: 'Release tension and find calm in stressful moments',
            icon: 'heart'
          },
          {
            id: 'better-sleep',
            name: 'Better Sleep',
            description: 'Prepare your mind and body for restful sleep',
            icon: 'moon'
          },
          {
            id: 'focus-concentration',
            name: 'Focus & Concentration',
            description: 'Enhance mental clarity and sustained attention',
            icon: 'target'
          },
          {
            id: 'anxiety-management',
            name: 'Anxiety Management',
            description: 'Find peace and manage anxious thoughts',
            icon: 'shield'
          },
          {
            id: 'self-confidence',
            name: 'Self-Confidence',
            description: 'Build inner strength and self-assurance',
            icon: 'star'
          },
          {
            id: 'gratitude-practice',
            name: 'Gratitude Practice',
            description: 'Cultivate appreciation and positive mindset',
            icon: 'sun'
          },
          {
            id: 'morning-energy',
            name: 'Morning Energy',
            description: 'Start your day with vitality and purpose',
            icon: 'sunrise'
          },
          {
            id: 'evening-winddown',
            name: 'Evening Wind-down',
            description: 'Transition peacefully from day to night',
            icon: 'sunset'
          }
        ]
      });
    }, 300);
  });
};

// Description: Get available voice options
// Endpoint: GET /api/meditation/voices
// Request: {}
// Response: { voices: Array<VoiceOption> }
export const getVoiceOptions = () => {
  console.log('Fetching voice options...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        voices: [
          {
            id: 'sarah-calm',
            name: 'Sarah',
            tone: 'Calm & Soothing',
            previewUrl: '/audio/preview-sarah.mp3'
          },
          {
            id: 'alex-energizing',
            name: 'Alex',
            tone: 'Energizing & Uplifting',
            previewUrl: '/audio/preview-alex.mp3'
          },
          {
            id: 'maya-gentle',
            name: 'Maya',
            tone: 'Gentle & Nurturing',
            previewUrl: '/audio/preview-maya.mp3'
          },
          {
            id: 'david-grounding',
            name: 'David',
            tone: 'Confident & Grounding',
            previewUrl: '/audio/preview-david.mp3'
          }
        ]
      });
    }, 300);
  });
};

// Description: Get available background sounds
// Endpoint: GET /api/meditation/backgrounds
// Request: {}
// Response: { backgrounds: Array<BackgroundSound> }
export const getBackgroundSounds = () => {
  console.log('Fetching background sounds...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        backgrounds: [
          {
            id: 'rain',
            name: 'Gentle Rain',
            category: 'Nature Sounds',
            previewUrl: '/audio/rain-preview.mp3'
          },
          {
            id: 'ocean',
            name: 'Ocean Waves',
            category: 'Nature Sounds',
            previewUrl: '/audio/ocean-preview.mp3'
          },
          {
            id: 'forest',
            name: 'Forest Ambience',
            category: 'Nature Sounds',
            previewUrl: '/audio/forest-preview.mp3'
          },
          {
            id: 'piano',
            name: 'Soft Piano',
            category: 'Soft Instrumental',
            previewUrl: '/audio/piano-preview.mp3'
          },
          {
            id: 'singing-bowls',
            name: 'Singing Bowls',
            category: 'Singing Bowls',
            previewUrl: '/audio/bowls-preview.mp3'
          },
          {
            id: 'white-noise',
            name: 'White Noise',
            category: 'White Noise',
            previewUrl: '/audio/whitenoise-preview.mp3'
          },
          {
            id: 'silence',
            name: 'Silence',
            category: 'Silence',
            previewUrl: ''
          }
        ]
      });
    }, 300);
  });
};

// Description: Create custom meditation
// Endpoint: POST /api/meditation/create
// Request: CreateMeditationRequest
// Response: { meditation: CustomMeditation, generationId: string }
export const createCustomMeditation = (data: CreateMeditationRequest) => {
  console.log('Creating custom meditation with data:', data);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        meditation: {
          _id: `meditation_${Date.now()}`,
          title: `Custom ${data.goal.replace('-', ' ')} Meditation`,
          goal: data.goal,
          duration: data.duration,
          voice: data.voice,
          backgroundSound: data.backgroundSound,
          audioUrl: `/audio/generated/meditation_${Date.now()}.mp3`,
          createdAt: new Date().toISOString()
        },
        generationId: `gen_${Date.now()}`
      });
    }, 2000);
  });
};

// Description: Get meditation generation status
// Endpoint: GET /api/meditation/generation/:id
// Request: { id: string }
// Response: { status: 'generating' | 'completed' | 'failed', progress: number, meditation?: CustomMeditation }
export const getMeditationGenerationStatus = (generationId: string) => {
  console.log('Checking generation status for:', generationId);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 'completed',
        progress: 100,
        meditation: {
          _id: generationId.replace('gen_', 'meditation_'),
          title: 'Your Custom Meditation',
          goal: 'stress-relief',
          duration: 10,
          voice: 'sarah-calm',
          backgroundSound: 'rain',
          audioUrl: `/audio/generated/${generationId}.mp3`,
          createdAt: new Date().toISOString()
        }
      });
    }, 1000);
  });
};

// Description: Get meditation presets
// Endpoint: GET /api/meditation/presets
// Request: { goal?: string, duration?: number }
// Response: { presets: Array<MeditationPreset> }
export const getMeditationPresets = (filters?: { goal?: string; duration?: number }) => {
  console.log('Fetching meditation presets with filters:', filters);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        presets: [
          {
            _id: 'preset_1',
            title: '5-Minute Morning Boost',
            duration: 5,
            goal: 'morning-energy',
            description: 'Start your day with positive energy and intention',
            audioUrl: '/audio/presets/morning-boost.mp3',
            thumbnail: '/images/morning-meditation.jpg',
            isPopular: true
          },
          {
            _id: 'preset_2',
            title: 'Deep Sleep Relaxation',
            duration: 20,
            goal: 'better-sleep',
            description: 'Drift into peaceful sleep with guided relaxation',
            audioUrl: '/audio/presets/deep-sleep.mp3',
            thumbnail: '/images/sleep-meditation.jpg',
            isPopular: true
          },
          {
            _id: 'preset_3',
            title: 'Stress Relief Break',
            duration: 10,
            goal: 'stress-relief',
            description: 'Quick stress relief for busy moments',
            audioUrl: '/audio/presets/stress-relief.mp3',
            thumbnail: '/images/stress-relief.jpg',
            isPopular: false
          },
          {
            _id: 'preset_4',
            title: 'Focus Enhancement',
            duration: 15,
            goal: 'focus-concentration',
            description: 'Sharpen your mind for important tasks',
            audioUrl: '/audio/presets/focus-enhancement.mp3',
            thumbnail: '/images/focus-meditation.jpg',
            isPopular: true
          }
        ]
      });
    }, 500);
  });
};

// Description: Get user's meditation library
// Endpoint: GET /api/meditation/library
// Request: {}
// Response: { meditations: Array<CustomMeditation> }
export const getUserMeditationLibrary = () => {
  console.log('Fetching user meditation library...');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        meditations: [
          {
            _id: 'user_med_1',
            title: 'My Morning Routine',
            goal: 'morning-energy',
            duration: 10,
            voice: 'sarah-calm',
            backgroundSound: 'forest',
            audioUrl: '/audio/user/morning-routine.mp3',
            createdAt: '2024-01-15T08:00:00Z'
          },
          {
            _id: 'user_med_2',
            title: 'Evening Calm',
            goal: 'evening-winddown',
            duration: 15,
            voice: 'maya-gentle',
            backgroundSound: 'ocean',
            audioUrl: '/audio/user/evening-calm.mp3',
            createdAt: '2024-01-14T20:30:00Z'
          }
        ]
      });
    }, 400);
  });
};