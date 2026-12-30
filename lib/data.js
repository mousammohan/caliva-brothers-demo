// Placeholder catalogue for the base. Real products/photos come in the design step.
export const categories = [
  { name: 'Sneakers', slug: 'sneakers', count: 18 },
  { name: 'Bags', slug: 'bags', count: 12 },
  { name: 'Clothing', slug: 'clothing', count: 24 },
  { name: 'Accessories', slug: 'accessories', count: 14 },
  { name: 'Watches', slug: 'watches', count: 15 },
];

const names = [
  ['Racing Chronograph Watch 45mm', 'Watches', 5599, 'Premium'],
  ['Custom Low-Top Sneakers Cream', 'Sneakers', 2999, 'New'],
  ['Aviator Sunglasses Gold Frame', 'Accessories', 1499, 'Popular'],
  ['Minimal Leather Wallet', 'Accessories', 999, null],
  ['Structured Handbag Tan', 'Bags', 3499, 'Premium'],
  ['Automatic ETA Watch Steel', 'Watches', 8999, 'New'],
  ['Runner Sneakers White Orange', 'Sneakers', 2799, null],
  ['Chronograph Watch Blue Dial', 'Watches', 4999, 'Popular'],
  ['Wayfarer Sunglasses Black', 'Accessories', 1299, null],
  ['Canvas Tote Bag', 'Bags', 1799, 'New'],
  ['Steel Bracelet Watch', 'Watches', 6499, null],
  ['High-Top Sneakers Black', 'Sneakers', 3299, 'Sold out'],
];

export const products = names.map(([name, category, price, badge], i) => ({
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  name, category, price, badge, audience: category === 'Bags' ? 'Women' : 'Men',
  tone: ['#ECE7E3', '#F3E9DC', '#E7E3EC', '#E3ECE7'][i % 4],
}));

export const inr = (n) => '₹' + n.toLocaleString('en-IN') + '.00';

export const policies = {
  'privacy-policy': 'Privacy Policy',
  'terms-conditions': 'Terms & Conditions',
  'shipping-policy': 'Shipping Policy',
  'refund-cancellation-policy': 'Refund & Cancellation',
  'returns-exchanges': 'Returns & Exchanges',
  'cookie-policy': 'Cookie Policy',
  'disclaimer': 'Disclaimer',
};
