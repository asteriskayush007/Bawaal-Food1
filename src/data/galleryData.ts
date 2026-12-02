export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  span: 'tall' | 'wide' | 'square';
  dishId?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-roll',
    title: 'Charcoal Chicken Kathi Roll',
    category: 'Rolls',
    caption: 'Flaky hand-tossed paratha layered with smoky chicken tikka & pickled onions.',
    image: './images/food/hero-roll.jpg',
    span: 'tall',
    dishId: 'chicken-kathi-roll',
  },
  {
    id: 'gal-dumplings',
    title: 'Steam & Bamboo',
    category: 'Momos',
    caption: 'Delicate folds lifted fresh out of roaring bamboo steamers.',
    image: './images/food/gallery-dumplings.jpg',
    span: 'wide',
    dishId: 'classic-veg-steamed-momos',
  },
  {
    id: 'gal-chilli',
    title: 'Wok-Glazed Chicken Chilli',
    category: 'Chinese',
    caption: 'High-flame tossed chicken morsels with toasted sesame & red chillies.',
    image: './images/food/hero-chinese.jpg',
    span: 'square',
    dishId: 'chicken-chilli',
  },
  {
    id: 'gal-crispy-momos',
    title: 'Panko Crunch Momos',
    category: 'Momos',
    caption: 'Golden crispy crust paired with fiery garlic-chilli & herb dips.',
    image: './images/food/crispy-momos.jpg',
    span: 'square',
    dishId: 'crispy-chicken-momos',
  },
  {
    id: 'gal-noodles',
    title: 'Midnight Wok Hakka Noodles',
    category: 'Rice & Noodles',
    caption: 'Hand-tossed noodles with crisp greens, roasted garlic & dark soy.',
    image: './images/food/hero-noodles.jpg',
    span: 'tall',
    dishId: 'hakka-noodles',
  },
  {
    id: 'gal-lollipops',
    title: 'Drums of Heaven',
    category: 'Chinese',
    caption: 'Frenched chicken winglets glazed in sticky Schezwan garlic reduction.',
    image: './images/food/chinese-wings.jpg',
    span: 'square',
    dishId: 'drums-of-heaven',
  },
  {
    id: 'gal-paneer-roll',
    title: 'Paneer Tikka Roll',
    category: 'Rolls',
    caption: 'Tandoori mustard-marinated paneer wrapped hot with mint chutney.',
    image: './images/food/paneer-roll.jpg',
    span: 'wide',
    dishId: 'paneer-tikka-roll',
  },
  {
    id: 'gal-fried-rice',
    title: 'Smoky Chicken Fried Rice',
    category: 'Rice & Noodles',
    caption: 'Long-grain basmati seared in cast-iron woks with egg & toasted garlic.',
    image: './images/food/fried-rice.jpg',
    span: 'square',
    dishId: 'chicken-fried-rice',
  },
  {
    id: 'gal-paneer-chilli',
    title: 'Paneer Chilli Dry',
    category: 'Chinese',
    caption: 'Crisp cottage cheese tossed with bell peppers & dried red chillies.',
    image: './images/food/gallery-paneer-tikka.jpg',
    span: 'square',
    dishId: 'paneer-chilli',
  },
];
