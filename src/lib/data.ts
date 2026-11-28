// Sample catalogue for the UI phase. Replace with Supabase data later.
export type Lang = 'en' | 'gu' | 'hi';
export type L = Record<Lang, string>;

export type Category = { slug: string; name: L; image: string; tint: [string, string]; sub: L };

export type Product = {
  slug: string;
  name: L;
  price: number;
  mrp: number;
  rating: number;
  reviews: string;
  image: string;
  tint: string;
  category: string;
  tag?: 'best' | 'new';
};

export const categories: Category[] = [
  { slug: 'feeding', image: '/images/categories/feeding.jpg', tint: ['#E3F0FF', '#C9E0FF'], name: { en: 'Feeding', gu: 'ફીડિંગ', hi: 'फीडिंग' }, sub: { en: 'Bottles, sippers & teethers for 0–6 years', gu: 'બોટલ, સિપર અને ટીથર — 0–6 વર્ષ માટે', hi: 'बोतल, सिपर और टीथर — 0–6 साल के लिए' } },
  { slug: 'diapering', image: '/images/categories/diapering.jpg', tint: ['#DDF7F3', '#B9EDE5'], name: { en: 'Diapering', gu: 'ડાયપર', hi: 'डायपर' }, sub: { en: 'Diapers, wipes & changing mats', gu: 'ડાયપર, વાઇપ્સ અને ચેન્જિંગ મેટ', hi: 'डायपर, वाइप्स और चेंजिंग मैट' } },
  { slug: 'bath', image: '/images/categories/bath.jpg', tint: ['#FFF3CC', '#FFE39A'], name: { en: 'Bath & Care', gu: 'સ્નાન અને કેર', hi: 'नहाना और केयर' }, sub: { en: 'Tubs, towels, bath toys & skin care', gu: 'ટબ, ટુવાલ, બાથ રમકડાં અને સ્કિન કેર', hi: 'टब, तौलिये, बाथ खिलौने और स्किन केयर' } },
  { slug: 'toys', image: '/images/categories/toys.jpg', tint: ['#FFE6EF', '#FFC9DC'], name: { en: 'Toys', gu: 'રમકડાં', hi: 'खिलौने' }, sub: { en: 'Learning, soft & ride-on toys', gu: 'શીખવાના, સોફ્ટ અને રાઇડ-ઓન રમકડાં', hi: 'सीखने वाले, सॉफ्ट और राइड-ऑन खिलौने' } },
  { slug: 'clothes', image: '/images/categories/clothes.jpg', tint: ['#EEE8FF', '#DCD0FF'], name: { en: 'Clothes', gu: 'કપડાં', hi: 'कपड़े' }, sub: { en: 'Frocks, tees, rompers & nightwear', gu: 'ફ્રોક, ટી-શર્ટ, રોમ્પર અને નાઇટવેર', hi: 'फ्रॉक, टी-शर्ट, रोम्पर और नाइटवियर' } },
  { slug: 'gear', image: '/images/categories/gear.jpg', tint: ['#FFE9DC', '#FFD2B8'], name: { en: 'Baby Gear', gu: 'બેબી ગિયર', hi: 'बेबी गियर' }, sub: { en: 'Strollers, carriers & car seats', gu: 'સ્ટ્રોલર, કેરિયર અને કાર સીટ', hi: 'स्ट्रॉलर, कैरियर और कार सीट' } },
  { slug: 'nursery', image: '/images/categories/nursery.jpg', tint: ['#DFF6E7', '#BDEBCD'], name: { en: 'Nursery', gu: 'નર્સરી', hi: 'नर्सरी' }, sub: { en: 'Cots, cradles & bedding', gu: 'પારણાં, ઝૂલા અને બેડિંગ', hi: 'पालने, झूले और बेडिंग' } },
  { slug: 'rideons', image: '/images/categories/rideons.jpg', tint: ['#E3F0FF', '#C9E0FF'], name: { en: 'Ride-ons', gu: 'સાઇકલ', hi: 'साइकिल' }, sub: { en: 'Tricycles, bikes & walkers', gu: 'ટ્રાઇસિકલ, સાઇકલ અને વૉકર', hi: 'ट्राइसाइकिल, साइकिल और वॉकर' } },
  { slug: 'books', image: '/images/categories/books.jpg', tint: ['#DDF7F3', '#B9EDE5'], name: { en: 'Books', gu: 'પુસ્તકો', hi: 'किताबें' }, sub: { en: 'Picture books & activity books', gu: 'ચિત્ર પુસ્તકો અને એક્ટિવિટી બુક', hi: 'चित्र पुस्तकें और एक्टिविटी बुक' } },
  { slug: 'gifts', image: '/images/categories/gifts.jpg', tint: ['#FFF3CC', '#FFE39A'], name: { en: 'Gift sets', gu: 'ગિફ્ટ સેટ', hi: 'गिफ्ट सेट' }, sub: { en: 'Ready-to-gift hampers', gu: 'ગિફ્ટ માટે તૈયાર હેમ્પર', hi: 'गिफ्ट के लिए तैयार हैम्पर' } },
];

const p = (
  slug: string, category: string, img: string, tint: string, price: number, mrp: number,
  rating: number, reviews: string, en: string, gu: string, hi: string, tag?: 'best' | 'new',
): Product => ({ slug, category, image: `/images/products/${img}.jpg`, tint, price, mrp, rating, reviews, name: { en, gu, hi }, tag });

export const products: Product[] = [
  p('anti-colic-bottle-250', 'feeding', 'bottle', '#E3F0FF', 349, 499, 4.6, '1.2k', 'Anti-colic feeding bottle, 250 ml', 'એન્ટી-કોલિક ફીડિંગ બોટલ, 250 મિલી', 'एंटी-कॉलिक फीडिंग बोतल, 250 मि.ली.', 'best'),
  p('diaper-pants-m-64', 'diapering', 'diaper', '#DDF7F3', 699, 999, 4.5, '860', 'Diaper pants, Medium, 64 pcs', 'ડાયપર પેન્ટ્સ, મીડિયમ, 64 નંગ', 'डायपर पैंट्स, मीडियम, 64 पीस'),
  p('abc-soft-blocks', 'toys', 'blocks', '#FFF3CC', 299, 549, 4.7, '430', 'ABC soft stacking blocks', 'ABC સોફ્ટ સ્ટેકિંગ બ્લોક્સ', 'ABC सॉफ्ट स्टैकिंग ब्लॉक्स'),
  p('lightweight-stroller', 'gear', 'stroller', '#FFE6EF', 4499, 6999, 4.4, '210', 'Lightweight baby stroller', 'હલકું બેબી સ્ટ્રોલર', 'हल्का बेबी स्ट्रॉलर', 'new'),
  p('bath-duck-set-3', 'bath', 'duck', '#E3F0FF', 149, 299, 4.3, '640', 'Bath duck squeeze toys, set of 3', 'બાથ ડક રમકડાં, 3 નો સેટ', 'बाथ डक खिलौने, 3 का सेट'),
  p('spill-proof-sipper-300', 'feeding', 'sipper', '#FFE6EF', 279, 449, 4.5, '520', 'Spill-proof sipper cup, 300 ml', 'ઢોળાય નહીં તેવો સિપર કપ, 300 મિલી', 'न गिरने वाला सिपर कप, 300 मि.ली.'),
  p('wooden-stacking-rings', 'toys', 'rings', '#DFF6E7', 249, 449, 4.6, '300', 'Wooden stacking rings', 'લાકડાની સ્ટેકિંગ રિંગ્સ', 'लकड़ी की स्टैकिंग रिंग्स', 'best'),
  p('wooden-cot-mattress', 'nursery', 'crib', '#FFF3CC', 8999, 12999, 4.6, '95', 'Wooden baby cot with mattress', 'ગાદલા સાથે લાકડાનું બેબી પારણું', 'गद्दे के साथ लकड़ी का बेबी पालना'),
  p('pull-back-car', 'toys', 'car', '#FFE9DC', 199, 399, 4.2, '780', 'Pull-back racing car', 'પુલ-બેક રેસિંગ કાર', 'पुल-बैक रेसिंग कार'),
  p('tricycle-basket', 'rideons', 'trike', '#EEE8FF', 2199, 3499, 4.5, '180', 'Kids tricycle with basket', 'બાસ્કેટ સાથે બાળકોની ટ્રાઇસિકલ', 'टोकरी के साथ बच्चों की ट्राइसाइकिल', 'new'),
  p('glass-bottle-120', 'feeding', 'bottle', '#DDF7F3', 399, 549, 4.5, '310', 'Glass feeding bottle, 120 ml', 'કાચની ફીડિંગ બોટલ, 120 મિલી', 'कांच की फीडिंग बोतल, 120 मि.ली.'),
  p('training-sipper-straw', 'feeding', 'sipper', '#FFF3CC', 229, 399, 4.3, '290', 'Training sipper with soft straw', 'સોફ્ટ સ્ટ્રો વાળો ટ્રેનિંગ સિપર', 'सॉफ्ट स्ट्रॉ वाला ट्रेनिंग सिपर', 'new'),
  p('feeding-gift-set', 'gifts', 'gift', '#EEE8FF', 899, 1499, 4.7, '140', 'Baby feeding gift set', 'બેબી ફીડિંગ ગિફ્ટ સેટ', 'बेबी फीडिंग गिफ्ट सेट'),
  p('bottles-pack-3', 'feeding', 'feeding-combo', '#FFE9DC', 749, 1199, 4.4, '230', 'Feeding bottles, pack of 3', 'ફીડિંગ બોટલ, 3 નો પેક', 'फीडिंग बोतल, 3 का पैक'),
  p('silicone-teething-rings', 'feeding', 'teether', '#DFF6E7', 199, 349, 4.6, '600', 'Silicone teething rings', 'સિલિકોન ટીથિંગ રિંગ્સ', 'सिलिकॉन टीथिंग रिंग्स', 'best'),
  p('sipper-handles-240', 'feeding', 'sipper', '#E3F0FF', 249, 399, 4.2, '180', 'Sipper with handles, 240 ml', 'હેન્ડલ વાળો સિપર, 240 મિલી', 'हैंडल वाला सिपर, 240 मि.ली.'),
  p('wide-neck-bottle-330', 'feeding', 'bottle', '#FFE6EF', 449, 649, 4.5, '260', 'Wide-neck bottle, 330 ml', 'પહોળા મોં વાળી બોટલ, 330 મિલી', 'चौड़े मुंह वाली बोतल, 330 मि.ली.'),
  p('bath-feed-duck-set', 'bath', 'bath-set', '#FFF3CC', 329, 549, 4.4, '150', 'Bath & feed duck set', 'સ્નાન અને ફીડિંગ ડક સેટ', 'नहाने और फीडिंग का डक सेट'),
  p('polka-party-frock', 'clothes', 'dress', '#FFE6EF', 549, 999, 4.5, '210', 'Polka-dot party frock, 1–2 years', 'પોલ્કા-ડોટ પાર્ટી ફ્રોક, 1–2 વર્ષ', 'पोल्का-डॉट पार्टी फ्रॉक, 1–2 साल'),
  p('heart-print-tee', 'clothes', 'tshirt', '#E3F0FF', 249, 499, 4.4, '380', 'Cotton T-shirt with heart print', 'હાર્ટ પ્રિન્ટ વાળું કોટન ટી-શર્ટ', 'हार्ट प्रिंट वाली कॉटन टी-शर्ट'),
  p('floral-cotton-frock', 'clothes', 'dress', '#FFF3CC', 449, 799, 4.6, '150', 'Floral cotton frock, 2–3 years', 'ફ્લોરલ કોટન ફ્રોક, 2–3 વર્ષ', 'फ्लोरल कॉटन फ्रॉक, 2–3 साल'),
  p('half-sleeve-tee-2', 'clothes', 'tshirt', '#DFF6E7', 399, 699, 4.3, '290', 'Half-sleeve tee, pack of 2', 'હાફ-સ્લીવ ટી-શર્ટ, 2 નો પેક', 'हाफ-स्लीव टी-शर्ट, 2 का पैक'),
  p('frilly-summer-dress', 'clothes', 'dress', '#EEE8FF', 599, 1099, 4.7, '120', 'Frilly summer dress, 3–4 years', 'ફ્રિલ વાળો સમર ડ્રેસ, 3–4 વર્ષ', 'फ्रिल वाली समर ड्रेस, 3–4 साल'),
  p('graphic-tee-boys', 'clothes', 'tshirt', '#FFE9DC', 299, 549, 4.4, '260', 'Graphic T-shirt for boys', 'છોકરાઓ માટે ગ્રાફિક ટી-શર્ટ', 'लड़कों के लिए ग्राफ़िक टी-शर्ट'),
  p('abc-picture-book', 'books', 'book', '#EEE8FF', 199, 299, 4.6, '410', 'My first ABC picture book', 'મારી પહેલી ABC ચિત્ર પુસ્તક', 'मेरी पहली ABC चित्र पुस्तक'),
];

export const dealSlugs = ['anti-colic-bottle-250', 'diaper-pants-m-64', 'abc-soft-blocks', 'lightweight-stroller', 'bath-duck-set-3', 'spill-proof-sipper-300', 'wooden-stacking-rings', 'wooden-cot-mattress', 'pull-back-car', 'tricycle-basket'];
export const fashionSlugs = ['polka-party-frock', 'heart-print-tee', 'floral-cotton-frock', 'half-sleeve-tee-2', 'frilly-summer-dress', 'graphic-tee-boys'];

export const getProduct = (slug: string) => products.find((x) => x.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const bySlugs = (slugs: string[]) => slugs.map((s) => getProduct(s)).filter(Boolean) as Product[];

export const rs = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const offPct = (x: Product) => Math.round((1 - x.price / x.mrp) * 100);
