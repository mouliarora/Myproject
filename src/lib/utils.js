/**
 * Join class names cleanly without extra dependencies.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Time-aware greeting for the student hero banner.
 */
export function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/**
 * Tone token map strictly using the CampusHub pastel palette.
 */
export const PASTEL_TONES = {
  ink: { bar: '#342A26' },
  lavender: {
    bg: 'bg-lavender-soft',
    solid: 'bg-lavender',
    text: 'text-lavender-deep',
    bar: '#B89CEB',
    dot: 'bg-lavender-mid',
    border: 'border-lavender',
    hex: '#D9C7F5',
  },
  peach: {
    bg: 'bg-peach-soft',
    solid: 'bg-peach',
    text: 'text-peach-deep',
    bar: '#EC9B86',
    dot: 'bg-peach-mid',
    border: 'border-peach',
    hex: '#F5B6A6',
  },
  sage: {
    bg: 'bg-sage-soft',
    solid: 'bg-sage',
    text: 'text-sage-deep',
    bar: '#82B58F',
    dot: 'bg-sage-mid',
    border: 'border-sage',
    hex: '#B9D7C0',
  },
  butter: {
    bg: 'bg-butter-soft',
    solid: 'bg-butter',
    text: 'text-butter-deep',
    bar: '#E2B443',
    dot: 'bg-butter-mid',
    border: 'border-butter',
    hex: '#F2D58A',
  },
  rose: {
    bg: 'bg-rose-soft',
    solid: 'bg-rose-dusty',
    text: 'text-rose-deep',
    bar: '#DC8AA9',
    dot: 'bg-rose-mid',
    border: 'border-rose-dusty',
    hex: '#E9A9C0',
  },
};
