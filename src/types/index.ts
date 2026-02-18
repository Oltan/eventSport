export interface Program {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  color: string;
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  titleKey: string;
  image: string;
  specialties: string[];
}

export interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  program: 'fitness' | 'crossfit' | 'yoga';
  trainerKey: string;
  locationKey: string;
}

export interface Testimonial {
  id: string;
  name: string;
  roleKey: string;
  contentKey: string;
  image: string;
  rating: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'fitness' | 'crossfit' | 'yoga' | 'venue';
}
