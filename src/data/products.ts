export type Product = {
  id: string;
  categoryId: string; // links this product to Category.id
  name: string;
  price: number; // stored as a number; the ₹ symbol is added in the UI
  quantity: string; // pack size such as '500 ml' — not a cart count
  image: string;
};

// Every categoryId below matches a real id in categories.ts.
// Lab Supplies (id '6') intentionally has no products yet, to show the empty state.
export const products: Product[] = [
  // STATIONERY — category '1'
  {
    id: 'p1',
    categoryId: '1',
    name: 'Spiral Notebook A5, 200 Ruled Pages',
    price: 85,
    quantity: '1 notebook',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Smooth Gel Pens, Assorted Colours',
    price: 60,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1590761131910-614cda70445f?w=400',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Neon Highlighters',
    price: 120,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1771868421764-a3de7fd9c4c1?w=400',
  },
  {
    id: 'p4',
    categoryId: '1',
    name: 'Sticky Notes 3 x 3 inch',
    price: 75,
    quantity: '400 sheets',
    image: 'https://images.unsplash.com/photo-1580934174026-8142803ebb5b?w=400',
  },

  // SNACKS — category '2'
  {
    id: 'p5',
    categoryId: '2',
    name: 'Classic Salted Potato Chips',
    price: 20,
    quantity: '52 g',
    image: 'https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=400',
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Oats & Honey Granola Bar',
    price: 35,
    quantity: '40 g',
    image: 'https://images.unsplash.com/photo-1633360821154-1935fb5671e6?w=400',
  },
  {
    id: 'p7',
    categoryId: '2',
    name: 'Masala Instant Noodles',
    price: 30,
    quantity: '70 g',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400',
  },
  {
    id: 'p8',
    categoryId: '2',
    name: 'Choco-Chip Cookies',
    price: 40,
    quantity: '120 g',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
  },

  // STUDY GEAR — category '3'
  {
    id: 'p9',
    categoryId: '3',
    name: 'Laptop Backpack, fits 15.6 inch',
    price: 1299,
    quantity: '25 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: 'p10',
    categoryId: '3',
    name: 'Scientific Calculator, 240 Functions',
    price: 650,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400',
  },

  // BOTTLES & FLASKS — category '4'
  {
    id: 'p11',
    categoryId: '4',
    name: 'Insulated Steel Water Bottle',
    price: 449,
    quantity: '1 L',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p12',
    categoryId: '4',
    name: 'Hot & Cold Thermos Flask',
    price: 599,
    quantity: '500 ml',
    image: 'https://images.unsplash.com/photo-1613645540553-d98859ffeec5?w=400',
  },

  // ROOM ESSENTIALS — category '5'
  {
    id: 'p13',
    categoryId: '5',
    name: 'Adjustable LED Desk Lamp',
    price: 799,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1621447980929-6638614633c8?w=400',
  },
  {
    id: 'p14',
    categoryId: '5',
    name: 'Soft Hostel Pillow',
    price: 349,
    quantity: '1 piece',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400',
  },
];
