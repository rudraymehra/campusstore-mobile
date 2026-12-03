// A type alias describes the shape every category object must have
export type Category = {
  id: string;
  name: string;
  image: string;
};

// Category[] = an array where every item must match the Category type
export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=300',
  },
  {
    id: '2',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=300',
  },
  {
    id: '3',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=300',
  },
  {
    id: '4',
    name: 'Bottles & Flasks',
    image: 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=300',
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=300',
  },
  {
    id: '6',
    name: 'Lab Supplies',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300',
  },
];
