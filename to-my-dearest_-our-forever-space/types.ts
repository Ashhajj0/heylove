
export interface Memory {
  id: string;
  date: string;
  title: string;
  description: string;
  mood: 'Happy' | 'Romantic' | 'Funny' | 'Special';
}

export interface BucketItem {
  id: string;
  task: string;
  completed: boolean;
}

export interface Song {
  title: string;
  artist: string;
  emoji: string;
}

export type View = 'home' | 'calendar' | 'game' | 'goals' | 'read';
