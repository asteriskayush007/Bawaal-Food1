export type PageRoute =
  | 'home'
  | 'explore'
  | 'menu'
  | 'about'
  | 'gallery'
  | 'contact'
  | 'cart';

export const ROUTE_HASH_MAP: Record<PageRoute, string> = {
  home: '#/',
  explore: '#/explore',
  menu: '#/menu',
  about: '#/about',
  gallery: '#/gallery',
  contact: '#/contact',
  cart: '#/cart',
};

export function parseHashToRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').toLowerCase();
  if (
    cleaned === 'explore' ||
    cleaned === 'menu' ||
    cleaned === 'about' ||
    cleaned === 'gallery' ||
    cleaned === 'contact' ||
    cleaned === 'cart'
  ) {
    return cleaned;
  }
  return 'home';
}
