export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface BrandConfig {
  brandName: string;
  shortName: string;
  kitchenName: string;
  tagline: string;
  heroEyebrow: string;
  heroTagline: string;
  address: string;
  city: string;
  phone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  email: string;
  openingHours: string;
  googleMapsUrl: string;
  /**
   * Leave socialLinks empty unless official handles are configured.
   * Reference site did not publish Instagram/Facebook links.
   */
  socialLinks: SocialLink[];
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: 'BAWAAL FOOD',
  shortName: 'BAWAAL',
  kitchenName: 'BAWAAL FOOD Kitchen',
  tagline: 'GOOD FOOD. NO BORING BITES.',
  heroEyebrow: 'LUCKNOW CULINARY EDITION',
  heroTagline: 'Bold flavours. Unforgettable cravings.',
  address:
    'Power House Chauraha, opposite Shakuntalam Hotel, Sector G, LDA Colony, Lucknow, Uttar Pradesh 226012',
  city: 'Lucknow',
  phone: '+91 99191 21513',
  whatsappNumber: '919919121513',
  whatsappUrl: 'https://wa.me/919919121513',
  email: 'craveit.editorial@gmail.com',
  openingHours: 'Mon - Sun: 6:00 AM - 11:30 PM',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Power+House+Chauraha+opposite+Shakuntalam+Hotel+Sector+G+LDA+Colony+Lucknow',
  socialLinks: [],
};

export interface AboutStat {
  label: string;
  value: string;
  note: string;
}

export interface KitchenPillar {
  id: string;
  title: string;
  description: string;
}

export const ABOUT_CONTENT = {
  badge: 'OUR KITCHEN PHILOSOPHY',
  heading: 'GOOD FOOD. NO BORING BITES.',
  subheading: 'Where Lucknowi Craft Meets Bold Food Editorial',
  paragraphs: [
    'Born in the culinary heart of Lucknow at LDA Colony, BAWAAL FOOD is not just dinner—it is an unapologetic sensory statement. We took the sacred craft of hand-rolled kathi rolls, bamboo-steamed momos, and wok-fired street gastronomy, and fused it with bold editorial aesthetics.',
    'Every spice blend is roasted and ground in-house. Flaky parathas are tossed on hot iron tawas, momos are freshly folded and steamed, and high-heat woks sear rich garlic, chillies, and tender proteins to golden perfection.',
    'No shortcuts. No synthetic additives. Just fresh cuts, authentic spices, and deep craveable flavour calibrated for the modern palate.',
    'From Power House Chauraha opposite Shakuntalam Hotel in LDA Colony, our team operates from dawn until late night (6:00 AM – 11:30 PM), serving 57 verified recipes made without synthetic additives or artificial colouring.',
  ],
  stats: [
    { label: 'Signature Recipes', value: '57', note: 'Authentic kitchen formulas' },
    { label: 'Core Categories', value: '4 Corridors', note: 'Rolls, Momos, Chinese, Rice & Noodles' },
    { label: 'Daily Flavour Lovers', value: '1,200+', note: 'Happy customers in Lucknow' },
    { label: 'Kitchen Hours', value: '6 AM – 11:30 PM', note: 'Fresh cooking all day long' },
  ] as AboutStat[],
  pillars: [
    {
      id: 'spices',
      title: 'IN-HOUSE ROASTED SPICES',
      description:
        'Every whole spice is dry roasted on hot cast-iron and hand-ground daily to preserve potent essential aromatics.',
    },
    {
      id: 'parathas',
      title: 'HAND-TOSSED PARATHAS',
      description:
        'Multi-layered flaky tawa parathas tossed to golden crunch with no compromise on authentic Lucknowi street texture.',
    },
    {
      id: 'natural',
      title: 'ZERO SYNTHETIC ADDITIVES',
      description:
        'Pure ingredients, farm-fresh poultry, dairy paneer, and natural red chillies—never artificial culinary chemicals.',
    },
    {
      id: 'wok',
      title: 'STEAMED & WOK-FIRED TO ORDER',
      description:
        'Momos fresh out of bamboo steamers and wok starters seared on roaring maximum-heat iron stoves upon each order.',
    },
  ] as KitchenPillar[],
};
