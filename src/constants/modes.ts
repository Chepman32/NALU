import {CalmModeId} from '../types/domain';

export interface ModeDefinition {
  id: CalmModeId;
  name: string;
  tagline: string;
  icon: string;
  gradient: [string, string];
  description: string;
}

export const MODE_DEFINITIONS: ModeDefinition[] = [
  {
    id: 'bubbles',
    name: 'Bubbles',
    tagline: 'Gentle rise',
    icon: 'circle-multiple-outline',
    gradient: ['#2B4865', '#6BC8FF'],
    description: 'Bubble-rich drift with softened fish focus.',
  },
  {
    id: 'schooling',
    name: 'Schooling',
    tagline: 'Synchronized',
    icon: 'fish',
    gradient: ['#1A5276', '#48A8E8'],
    description: 'Tighter boids cohesion and sweeping arcs.',
  },
  {
    id: 'plantSway',
    name: 'Plant Sway',
    tagline: 'Forest floor',
    icon: 'leaf',
    gradient: ['#0F5132', '#5DBB89'],
    description: 'Plant movement amplified with fish de-emphasis.',
  },
  {
    id: 'nightWatch',
    name: 'Night Watch',
    tagline: 'Moonlight',
    icon: 'moon-waning-crescent',
    gradient: ['#152238', '#7DA4FF'],
    description: 'Night lighting, flashlight cone, calm deep-water glow.',
  },
  {
    id: 'silent',
    name: 'Silent',
    tagline: 'Stillness',
    icon: 'volume-off',
    gradient: ['#2A3242', '#A0AABF'],
    description: 'Motion and saturation reduced for sensory reset.',
  },
  {
    id: 'grounding',
    name: 'Grounding',
    tagline: '5-4-3-2-1',
    icon: 'meditation',
    gradient: ['#1B4D5A', '#77D7D1'],
    description: 'Guided sensory anchor with step-by-step prompts.',
  },
];

export const GROUNDING_STEPS = [
  'Notice 5 things you can see.',
  'Notice 4 things you can feel.',
  'Notice 3 things you can hear.',
  'Notice 2 things you can smell.',
  'Notice 1 thing you can taste.',
  'You are here.',
];
