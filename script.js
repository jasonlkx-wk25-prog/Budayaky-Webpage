
const SITEMAP = {
  homepage: {
    id: 'homepage',
    label: 'Homepage',
    icon: 'fa-house',
    subpages: [
      { id: 'overview', label: 'Introduction & Search' },
      { id: 'featured', label: 'Featured Destinations' },
      { id: 'cultural-hub', label: 'Cultural Highlights' }
    ]
  },
  explore: {
    id: 'explore',
    label: 'Explore',
    icon: 'fa-compass',
    subpages: [
      { id: 'popular', label: 'Popular Places' },
      { id: 'historical', label: 'Historical Places' },
      { id: 'adventure', label: 'Adventure Activities' },
      { id: 'food', label: 'Local Food' }
    ]
  },
  experience: {
    id: 'experience',
    label: 'Experience',
    icon: 'fa-hands-holding-circle',
    subpages: [
      { id: 'hosts', label: 'Local Host Profile' },
      { id: 'details', label: 'Experience Details' },
      { id: 'booking', label: 'Booking' }
    ]
  },
  planner: {
    id: 'planner',
    label: 'Trip Planner',
    icon: 'fa-map-location-dot',
    subpages: [
      { id: 'schedule', label: 'Create Schedule' },
      { id: 'budget', label: 'Travel Budget' },
      { id: 'map', label: 'Interactive Map' },
      { id: 'weather', label: 'Weather Information' }
    ]
  },
  community: {
    id: 'community',
    label: 'Community',
    icon: 'fa-users',
    subpages: [
      { id: 'reviews', label: 'Travel Reviews' },
      { id: 'photos', label: 'Travel Photos' },
      { id: 'tips', label: 'Travel Tips' },
      { id: 'recommendations', label: 'User Recommendations' }
    ]
  },
  account: {
    id: 'account',
    label: 'User Account',
    icon: 'fa-user-shield',
    subpages: [
      { id: 'auth', label: 'Sign up/Log in' },
      { id: 'bookings', label: 'My Bookings' },
      { id: 'myschedule', label: 'My Schedule' },
      { id: 'wishlist', label: 'Saved Wishlist' },
      { id: 'settings', label: 'Account Settings' }
    ]
  }
};


const FEATURED_DESTINATIONS = [
  {
    id: 'dest-kl',
    name: 'Kuala Lumpur',
    state: 'Federal Territory',
    region: 'Peninsular West',
    tagline: 'Skyline Wonders & Colonial Heritage',
    description: 'Where gleaming Twin Towers rise beside Moorish domes, bustling night markets in Jalan Alor, and sacred limestone shrines at Batu Caves.',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=80',
    badge: 'Capital City',
    bestTime: 'May – Jul',
    priceFromMYR: 180
  },
  {
    id: 'dest-penang',
    name: 'George Town, Penang',
    state: 'Pulau Pinang',
    region: 'Peninsular West',
    tagline: 'UNESCO Street Art & Hawker Capital',
    description: 'Wander pastel Peranakan shophouses, heritage clan jetties, and savor world-famous Char Kway Teow and Penang Assam Laksa.',
    image: 'https://images.unsplash.com/photo-1585747477469-502ca39d8a08?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badge: 'UNESCO Heritage',
    bestTime: 'Dec – Mar',
    priceFromMYR: 150
  },
  {
    id: 'dest-melaka',
    name: 'Melaka Historic City',
    state: 'Melaka',
    region: 'Peninsular West',
    tagline: 'Maritime Spice Port & Baba-Nyonya Soul',
    description: 'Explore crimson Dutch Stadthuys squares, Portuguese A Famosa ruins, Jonker Walk antiques, and fragrant Nyonya laksa.',
    image: 'https://images.unsplash.com/photo-1720511849359-4fa5df588340?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badge: 'Living History',
    bestTime: 'Year-Round',
    priceFromMYR: 140
  },
  {
    id: 'dest-sabah',
    name: 'Sabah & Sarawak (Borneo)',
    state: 'East Malaysia',
    region: 'Borneo',
    tagline: 'Ancient Rainforests, Peaks & Longhouses',
    description: 'Ascend granite Mount Kinabalu, dive Sipadan coral walls, and experience indigenous Kadazan-Dusun & Iban hospitality.',
    image: 'https://images.unsplash.com/photo-1716875764283-d1229758d967?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badge: 'Eco Adventure',
    bestTime: 'Mar – Sep',
    priceFromMYR: 320
  },
  {
    id: 'dest-langkawi',
    name: 'Langkawi Archipelago',
    state: 'Kedah',
    region: 'Peninsular West',
    tagline: '99 Emerald Islands & UNESCO Geopark',
    description: 'Soar above ancient Cambrian rainforests on the SkyCab, kayak mangrove karst rivers, and unwind on Tanjung Rhu sands.',
    image: 'https://images.unsplash.com/photo-1583316369024-8a4eb52ec261?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badge: 'Island Escape',
    bestTime: 'Nov – Apr',
    priceFromMYR: 220
  },
  {
    id: 'dest-cameron',
    name: 'Cameron Highlands',
    state: 'Pahang',
    region: 'Peninsular Central',
    tagline: 'Misty Tea Terraces & Mossy Forests',
    description: 'Breathe crisp mountain air amidst emerald Boh tea plantations, strawberry farms, and Tudor-style highland cottages.',
    image: 'https://images.unsplash.com/photo-1602561103826-70c3dca2f4f1?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    badge: 'Highland Retreat',
    bestTime: 'Feb – Aug',
    priceFromMYR: 160
  }
];

const POPULAR_PLACES = [
  { id: 'pop-1', name: 'Petronas Twin Towers & KLCC', state: 'Kuala Lumpur', region: 'Peninsular West', rating: 4.9, tag: 'Iconic Landmark', desc: '88-story stainless steel and glass towers joined by the double-decker Skybridge at 170m above Kuala Lumpur.', image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80' },
  { id: 'pop-2', name: 'Batu Caves Rainbow Steps', state: 'Selangor', region: 'Peninsular West', rating: 4.8, tag: 'Sacred Sanctuary', desc: '272 vibrant steps leading into soaring cathedral limestone caverns guarded by the 42.7m golden Lord Murugan statue.', image: 'https://images.unsplash.com/photo-1596306499317-8490232098fa?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'pop-3', name: 'George Town Heritage Murals', state: 'Penang', region: 'Peninsular West', rating: 4.9, tag: 'Street Culture', desc: 'Interactive murals along Armenian Street celebrating Penang childhood nostalgia, clan houses, and kopitiam culture.', image: 'https://images.unsplash.com/photo-1579962738895-c26093956e8b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'pop-4', name: 'Pulau Redang Crystal Lagoon', state: 'Terengganu', region: 'Peninsular East', rating: 4.9, tag: 'Marine Park', desc: 'Powder-white coral beaches and turquoise waters teeming with green sea turtles and blacktip reef sharks.', image: 'https://images.unsplash.com/photo-1595144593798-8f7e34c157aa?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'pop-5', name: 'Mount Kinabalu National Park', state: 'Sabah', region: 'Borneo', rating: 5.0, tag: 'UNESCO World Heritage', desc: 'Southeast Asia’s botanical treasure trove home to 5,000+ vascular plant species, Rafflesia flowers, and Low’s Peak (4,095m).', image: 'https://images.unsplash.com/photo-1571643610560-4c2f7415555f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'pop-6', name: 'Langkawi SkyBridge & Cable Car', state: 'Kedah', region: 'Peninsular West', rating: 4.8, tag: 'Engineering Marvel', desc: 'Curved pedestrian suspension bridge floating 660m above sea level with panoramic Andaman Sea vistas.', image: 'https://images.unsplash.com/photo-1698348186443-4b4f72668a30?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' }
];

const HISTORICAL_PLACES = [
  { id: 'hist-1', era: '1511 CE', name: 'A Famosa Fortress', location: 'Melaka', dynasty: 'Portuguese & Dutch Era', story: 'Built by Alfonso de Albuquerque in 1511, the surviving Porta de Santiago gate stands as one of the oldest European architectural remains in Southeast Asia.', image: 'https://images.unsplash.com/photo-1786930376576-0f73346fb070?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'hist-2', era: '1650 CE', name: 'The Stadthuys & Christ Church', location: 'Melaka', dynasty: 'Dutch East India Company', story: 'Distinguished by deep terracotta-red walls and louvered timber windows, serving as the official residence of Dutch governors for over a century.', image: 'https://images.unsplash.com/photo-1684507276220-be285521d741?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'hist-3', era: '1891 CE', name: 'Kek Lok Si Temple', location: 'Air Itam, Penang', dynasty: 'Late Qing & Nanyang', story: 'Malaysia’s largest Buddhist temple complex blending Chinese, Thai, and Burmese pagoda craftsmanship across hillside terraces.', image: 'https://images.unsplash.com/photo-1581258465293-cd941f73bc4d?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'hist-4', era: '1897 CE', name: 'Sultan Abdul Samad Building', location: 'Dataran Merdeka, KL', dynasty: 'Indo-Saracenic Revival', story: 'Crowned with gleaming copper onion domes and a 41m clock tower where the Malayan flag was first hoisted on August 31, 1957.', image: 'https://images.unsplash.com/photo-1579228157764-dd734897d9b4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { id: 'hist-5', era: '1915 CE', name: "Kellie's Castle", location: 'Batu Gajah, Perak', dynasty: 'Scottish Colonial Romance', story: 'An unfinished Moorish-Scottish mansion built by planter William Kellie-Smith, featuring secret tunnels and Malaya’s first planned elevator.', image: 'https://images.pexels.com/photos/38807126/pexels-photo-38807126.jpeg' },
  { id: 'hist-6', era: 'Living Heritage', name: 'Sarawak Cultural Village', location: 'Santubong, Kuching', dynasty: 'Borneo Indigenous Tribes', story: 'An award-winning living museum showcasing authentic Bidayuh, Iban, Orang Ulu, Melanau, and Penan architecture and music.', image: 'https://images.unsplash.com/photo-1742816387239-f83e9552bdcf?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' }
];

const ADVENTURE_ACTIVITIES = [
  { id: 'adv-1', title: 'Sipadan Wall Scuba Diving', location: 'Semporna, Sabah', difficulty: 'Advanced', duration: 'Full Day (3 Dives)', priceMYR: 680, highlight: 'Barracuda Point & Turtle Cavern', desc: 'Descend 600 meters along an oceanic volcanic pinnacle surrounded by swirling tornadoes of barracuda and hawksbill turtles.' },
  { id: 'adv-2', title: 'Taman Negara Canopy Walkway', location: 'Jerantut, Pahang', difficulty: 'Easy–Moderate', duration: 'Half Day', priceMYR: 145, highlight: '130-Million-Year-Old Rainforest', desc: 'Walk 40 meters above the jungle floor across the world’s longest suspension canopy bridge in Peninsular Malaysia’s primary rainforest.' },
  { id: 'adv-3', title: 'Mount Kinabalu Summit Climb', location: 'Ranau, Sabah', difficulty: 'Challenging', duration: '2 Days / 1 Night', priceMYR: 1350, highlight: 'Sunrise at 4,095m Low’s Peak', desc: 'Trek through montane oak and cloud forests to Laban Rata before a pre-dawn rope-assisted ascent across glacial granite slabs.' },
  { id: 'adv-4', title: 'Kiulu River White Water Rafting', location: 'Tamparuli, Sabah', difficulty: 'Beginner Friendly', duration: '4 Hours', priceMYR: 195, highlight: 'Grade I–II Rapids & Jungle Villages', desc: 'Paddle 15km through lush bamboo valleys and suspension bridges with certified river guides and riverside BBQ lunch.' },
  { id: 'adv-5', title: 'Gunung Mulu Caves Expedition', location: 'Miri, Sarawak', difficulty: 'Moderate', duration: '2 Days', priceMYR: 490, highlight: 'Deer Cave & 2 Million Bats Exodus', desc: 'Explore colossal limestone chambers including Sarawak Chamber and witness the dusk exodus of millions of wrinkle-lipped bats.' }
];

const LOCAL_FOODS = [
  { id: 'food-1', name: 'Nasi Lemak Bungkus', origin: 'National Dish (Selangor & KL)', spice: 3, category: 'Rice & Sambal', priceRange: 'RM 4 – RM 15', desc: 'Fragrant coconut-pandan steamed rice crowned with fiery anchovy sambal, crispy ikan bilis, roasted peanuts, cucumber, and boiled egg.' },
  { id: 'food-2', name: 'Penang Char Kway Teow', origin: 'George Town, Penang', spice: 2, category: 'Wok Noodles', priceRange: 'RM 8 – RM 14', desc: 'Flat rice noodles stir-fried over roaring charcoal heat with cockles, prawns, Chinese sausage, bean sprouts, and smoky wok hei.' },
  { id: 'food-3', name: 'Sarawak Laksa', origin: 'Kuching, Sarawak', spice: 3, category: 'Noodle Soup', priceRange: 'RM 9 – RM 15', desc: 'Vermicelli bathed in an aromatic shrimp-and-spice broth enriched with coconut milk, shredded chicken, omelette strips, and calamansi lime.' },
  { id: 'food-4', name: 'Roti Canai & Teh Tarik', origin: 'Mamak Stalls Nationwide', spice: 2, category: 'Breakfast & Supper', priceRange: 'RM 3 – RM 8', desc: 'Flaky, hand-tossed golden flatbread served crisp alongside dhal curry and frothy pulled milk tea.' },
  { id: 'food-5', name: 'Melaka Gula Melaka Cendol', origin: 'Jonker Street, Melaka', spice: 0, category: 'Dessert', priceRange: 'RM 5 – RM 9', desc: 'Shaved ice drenched in rich palm sugar syrup, fresh coconut milk, pandan jelly noodles, and creamy red beans.' },
  { id: 'food-6', name: 'Satay Kajang & Kuah Kacang', origin: 'Kajang, Selangor', spice: 2, category: 'Charcoal Grill', priceRange: 'RM 12 – RM 25', desc: 'Turmeric-marinated chicken and beef skewers grilled over coconut shell embers, dipped in chunky spiced peanut sauce.' }
];

const LOCAL_HOSTS = [
  { id: 'host-1', name: 'Puan Mariam Ismail', role: 'Master Batik Canting Artisan', location: 'Kota Bharu, Kelantan', years: 24, languages: ['Bahasa Melayu', 'English'], rating: 4.98, reviews: 142, expId: 'exp-batik', bio: 'Third-generation Kelantanese textile artist preserving hand-drawn beeswax resist batik techniques using natural mangrove and indigo dyes.' },
  { id: 'host-2', name: 'Chef Desmond Tan', role: '4th-Gen Baba Nyonya Culinary Host', location: 'Jonker Quarter, Melaka', years: 18, languages: ['English', 'Mandarin', 'Baba Malay'], rating: 4.96, reviews: 198, expId: 'exp-nyonya', bio: 'Welcomes travelers into his 1890 ancestral courtyard house to pound rempah spice pastes from scratch on granite batu lesung.' },
  { id: 'host-3', name: 'Markus ak Nyambong', role: 'Bidayuh Rainforest Guide & Homestay Host', location: 'Annah Rais Longhouse, Sarawak', years: 15, languages: ['Bidayuh', 'English', 'Malay'], rating: 4.99, reviews: 116, expId: 'exp-borneo', bio: 'Leads ethnobotanical bamboo forest treks, traditional bamboo-cooked Ayam Pansuh feasts, and gong-music evenings.' },
  { id: 'host-4', name: 'Kavitha Subramaniam', role: 'Highland Tea Sommelier & Naturalist', location: 'Tanah Rata, Cameron Highlands', years: 12, languages: ['English', 'Tamil', 'Malay'], rating: 4.94, reviews: 89, expId: 'exp-tea', bio: 'Guides small groups through misty upland tea estates at dawn, followed by single-estate oolong & black tea tasting.' }
];

const EXPERIENCES_DATA = [
  {
    id: 'exp-batik',
    title: 'Kelantan Hand-Drawn Batik & Natural Dye Workshop',
    hostId: 'host-1',
    hostName: 'Puan Mariam Ismail',
    location: 'Kota Bharu, Kelantan',
    duration: '3.5 Hours',
    priceMYR: 165,
    groupSize: 'Max 6 guests',
    tagline: 'Craft your own 100% silk batik scarf with brass canting tools.',
    highlights: [
      'Sketch traditional Bunga Raya & Pucuk Rebung motifs on pure silk',
      'Master molten beeswax line-drawing with traditional copper canting',
      'Hand-paint botanical pigments and take home your finished scarf',
      'Includes traditional Kelantanese kuih-muih & pandan tea'
    ]
  },
  {
    id: 'exp-nyonya',
    title: 'Heritage Peranakan Kitchen: Nyonya Laksa & Kuih Ondeh',
    hostId: 'host-2',
    hostName: 'Chef Desmond Tan',
    location: 'Melaka Historic Core',
    duration: '4 Hours',
    priceMYR: 210,
    groupSize: 'Max 8 guests',
    tagline: 'Morning spice market tour & hands-on Peranakan feast.',
    highlights: [
      'Guided walk through Melaka morning market to select galangal, lemongrass & torch ginger',
      'Pound authentic Nyonya rempah paste using heritage granite mortars',
      'Cook Ayam Pongteh, Nyonya Laksa, and Gula Melaka Ondeh-Ondeh',
      'Dine in a restored 19th-century Peranakan courtyard dining hall'
    ]
  },
  {
    id: 'exp-borneo',
    title: 'Bidayuh Longhouse Immersion & Bamboo Cooking',
    hostId: 'host-3',
    hostName: 'Markus ak Nyambong',
    location: 'Annah Rais, Kuching, Sarawak',
    duration: '6 Hours',
    priceMYR: 260,
    groupSize: 'Max 10 guests',
    tagline: 'Forage jungle ferns and cook over open bamboo embers.',
    highlights: [
      'Traditional welcome ceremony with tuak rice wine & bamboo bridge walk',
      'Forage midin jungle ferns and wild tapioca leaves with elders',
      'Prepare Ayam Pansuh (chicken slow-roasted inside green bamboo)',
      'Evening bamboo percussion session in the communal baruk house'
    ]
  },
  {
    id: 'exp-tea',
    title: 'Sunrise Mossy Forest & Cameron Tea Tasting',
    hostId: 'host-4',
    hostName: 'Kavitha Subramaniam',
    location: 'Brinchang & Tanah Rata, Pahang',
    duration: '4.5 Hours',
    priceMYR: 185,
    groupSize: 'Max 8 guests',
    tagline: 'Cloud-forest boardwalk trek & artisanal highland tea flight.',
    highlights: [
      'Golden-hour photography overlook across undulating emerald tea valleys',
      'Guided boardwalk exploration of carnivorous pitcher plants & orchids',
      'Private tasting of 5 single-origin Malaysian highland teas & scones'
    ]
  }
];

const MAP_PINS = [
  { id: 'pin-langkawi', name: 'Langkawi', state: 'Kedah', x: 18, y: 18, region: 'North West', highlight: '99-Island Geopark & SkyBridge', tip: 'Rent a scooter or car; duty-free island shopping.' },
  { id: 'pin-penang', name: 'George Town', state: 'Penang', x: 22, y: 29, region: 'North West', highlight: 'UNESCO Street Art & Hawker Food', tip: 'Stay in a heritage shophouse in Armenian Street.' },
  { id: 'pin-cameron', name: 'Cameron Highlands', state: 'Pahang', x: 27, y: 44, region: 'Central Highlands', highlight: 'Tea Plantations & Mossy Forest', tip: 'Pack a light sweater; temperatures drop to 15°C.' },
  { id: 'pin-kl', name: 'Kuala Lumpur', state: 'Federal Territory', x: 26, y: 57, region: 'Central West', highlight: 'Petronas Twin Towers & Batu Caves', tip: 'Use MRT/LRT + Touch n Go card to beat traffic.' },
  { id: 'pin-melaka', name: 'Melaka', state: 'Melaka', x: 29, y: 67, region: 'South West', highlight: 'Stadthuys, A Famosa & Jonker Walk', tip: 'Visit Friday–Sunday evenings for Jonker Night Market.' },
  { id: 'pin-redang', name: 'Pulau Redang', state: 'Terengganu', x: 37, y: 31, region: 'East Coast', highlight: 'Sea Turtles & Coral Reefs', tip: 'Open March–October; closed during NE monsoon.' },
  { id: 'pin-kuching', name: 'Kuching', state: 'Sarawak (Borneo)', x: 63, y: 74, region: 'Borneo', highlight: 'Sarawak Laksa, Bako & Cultural Village', tip: 'Base yourself along the Kuching Waterfront.' },
  { id: 'pin-mulu', name: 'Gunung Mulu', state: 'Sarawak (Borneo)', x: 75, y: 54, region: 'Borneo', highlight: 'UNESCO Caves & Pinnacles', tip: 'Accessible via short domestic flight from Miri or KK.' },
  { id: 'pin-kk', name: 'Kota Kinabalu & Kinabalu', state: 'Sabah (Borneo)', x: 84, y: 36, region: 'Borneo', highlight: 'Mount Kinabalu & Tunku Abdul Rahman Marine Park', tip: 'Book Kinabalu summit permits 4–6 months ahead.' },
  { id: 'pin-sipadan', name: 'Semporna & Sipadan', state: 'Sabah (Borneo)', x: 91, y: 45, region: 'Borneo', highlight: 'World-Class Wall Diving & Water Villas', tip: 'Stay on Mabul or Kapalai for daily Sipadan boat access.' }
];

const TRAVEL_PHOTOS = [
  { id: 'ph-1', title: 'Twilight over Petronas Twin Towers', category: 'Architecture', location: 'Kuala Lumpur', author: '@amirul_lens', url: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=80', caption: 'Blue hour reflection from KLCC Park fountains.' },
  { id: 'ph-2', title: 'Emerald Tea Valleys at Dawn', category: 'Nature', location: 'Cameron Highlands, Pahang', author: '@chloe_wanders', url: 'https://images.unsplash.com/photo-1635756227689-01eda5140530?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', caption: 'Morning mist lifting over Sungai Palas tea terraces.' },
  { id: 'ph-3', title: 'Peranakan Heritage Shophouses', category: 'Heritage', location: 'George Town, Penang', author: '@penangfoodie', url: 'https://images.unsplash.com/photo-1727893256805-fae3e337e4d9?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', caption: 'Intricate timber shutters and ceramic tiles in George Town.' },
  { id: 'ph-4', title: 'Granite Peaks of Kinabalu', category: 'Nature', location: 'Ranau, Sabah', author: '@borneotrekker', url: 'https://images.unsplash.com/photo-1681081449038-524f4683c6aa?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', caption: 'Golden sunrise breaking above the clouds at 4,095 meters.' },
  { id: 'ph-5', title: 'Crimson Dutch Square', category: 'Heritage', location: 'Melaka', author: '@melakastories', url: 'https://images.unsplash.com/photo-1571761348738-f448a9739ff5?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', caption: 'Historic red facade along the Melaka River.' },
  { id: 'ph-6', title: 'Turquoise Waters of Redang', category: 'Islands', location: 'Terengganu', author: '@islandhopper_my', url: 'https://images.unsplash.com/photo-1715314681958-e6d991903e17?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', caption: 'Crystal clarity on Long Beach before midday.' }
];


const state = {
  activeMain: 'homepage',
  activeSub: 'overview',
  currency: 'MYR', // 'MYR' or 'USD' (1 USD ≈ 4.45 MYR)
  searchQuery: '',
  exploreRegionFilter: 'All',
  foodSpiceFilter: 'All',
  selectedHostId: 'host-1',
  selectedExpId: 'exp-batik',
  selectedMapPinId: 'pin-kl',
  weatherRegion: 'west',
  weatherMonth: 'May',
  photoCategory: 'All',
  reviewRegionFilter: 'All',
  authMode: 'login', // 'login' or 'signup'
  user: {
    isLoggedIn: true,
    name: 'Aisyah Zulkifli',
    email: 'aisyah.travel@budayaku.my',
    homeCity: 'Kuala Lumpur',
    travelStyle: 'Cultural & Culinary Explorer',
    notifications: {
      bookingAlerts: true,
      monsoonTips: true,
      communityReplies: false
    }
  },
  wishlist: [
    { id: 'dest-penang', title: 'George Town, Penang', type: 'Destination', location: 'Pulau Pinang' },
    { id: 'dest-sabah', title: 'Sabah & Sarawak (Borneo)', type: 'Destination', location: 'East Malaysia' },
    { id: 'food-1', title: 'Nasi Lemak Bungkus', type: 'Local Food', location: 'Selangor & KL' }
  ],
  bookings: [
    {
      id: 'BK-8821',
      expId: 'exp-nyonya',
      title: 'Heritage Peranakan Kitchen: Nyonya Laksa & Kuih Ondeh',
      host: 'Chef Desmond Tan',
      location: 'Melaka Historic Core',
      date: '2026-12-18',
      guests: 2,
      addon: 'Private Trishaw Heritage Transfer',
      totalMYR: 470,
      status: 'Confirmed'
    },
    {
      id: 'BK-7490',
      expId: 'exp-batik',
      title: 'Kelantan Hand-Drawn Batik & Natural Dye Workshop',
      host: 'Puan Mariam Ismail',
      location: 'Kota Bharu, Kelantan',
      date: '2027-01-12',
      guests: 1,
      addon: 'Extra Silk Shawl Kit',
      totalMYR: 215,
      status: 'Upcoming'
    }
  ],
  schedule: [
    { id: 'sch-1', day: 'Day 1', time: '09:00', city: 'Kuala Lumpur', activity: 'Batu Caves Morning Climb & Teh Tarik Breakfast', notes: 'Arrive early before 9:30 AM crowd' },
    { id: 'sch-2', day: 'Day 1', time: '16:30', city: 'Kuala Lumpur', activity: 'Sultan Abdul Samad Building & Merdeka Square Walk', notes: 'Golden hour photos' },
    { id: 'sch-3', day: 'Day 2', time: '10:30', city: 'Melaka', activity: 'A Famosa, Stadthuys & Nyonya Laksa Lunch', notes: '2-hour drive south from KL' },
    { id: 'sch-4', day: 'Day 3', time: '11:00', city: 'George Town, Penang', activity: 'Armenian Street Murals & Char Kway Teow Trail', notes: 'Morning flight to PEN' }
  ],
  budget: {
    days: 6,
    travelers: 2,
    flights: 950,
    accommodation: 1400,
    food: 650,
    transport: 380,
    activities: 720,
    souvenirs: 300
  },
  reviews: [
    { id: 'rev-1', author: 'Daniel Tan', country: 'Singapore', destination: 'George Town, Penang', region: 'Peninsular West', rating: 5, date: 'Nov 2026', text: 'Walking through Armenian Street at sunrise before the cafes open is pure magic. Do not miss the Penang Assam Laksa near Air Itam!' },
    { id: 'rev-2', author: 'Elena Rostova', country: 'Germany', destination: 'Sabah & Sarawak (Borneo)', region: 'Borneo', rating: 5, date: 'Oct 2026', text: 'Staying in the Bidayuh longhouse and climbing Mount Kinabalu were the highlights of my year. Malaysian hospitality is unmatched.' },
    { id: 'rev-3', author: 'Hafiz Rahman', country: 'Malaysia', destination: 'Melaka Historic City', region: 'Peninsular West', rating: 4, date: 'Nov 2026', text: 'Booked the Nyonya cooking workshop through Budayaku—pounding fresh rempah in a 19th-century courtyard was unforgettable.' }
  ],
  recommendations: [
    { id: 'rec-1', title: 'Sekinchan Emerald Paddy Fields & Fishing Village', state: 'Selangor', submittedBy: 'Mei Ling', votes: 64, tag: 'Hidden Gem', desc: 'Just 90 minutes north of KL—cycle through endless green rice fields in April/May or golden harvest fields in June, then feast on fresh seafood.' },
    { id: 'rec-2', title: 'Ipoh Concubine Lane & Limestone Cave Temples', state: 'Perak', submittedBy: 'Arjun K.', votes: 52, tag: 'Food & Heritage', desc: 'Sip silky white coffee in old-school kopitiams, explore Kek Look Tong cave gardens, and sample famous Ipoh bean sprout chicken.' },
    { id: 'rec-3', title: 'Semporna Bohey Dulang Crater Lagoon Hike', state: 'Sabah', submittedBy: 'Sarah Jenkins', votes: 49, tag: 'Island Vista', desc: 'A steep 700m jungle trail rewards you with the most iconic turquoise volcanic lagoon panorama in all of Borneo.' },
    { id: 'rec-4', title: 'Kuala Terengganu Crystal Mosque & Pasar Payang', state: 'Terengganu', submittedBy: 'Zulhilmi', votes: 38, tag: 'East Coast Culture', desc: 'Browse handwoven Songket silk and brassware at Pasar Payang before watching sunset reflect off the steel-and-glass Crystal Mosque.' }
  ]
};


function formatPrice(myrAmount) {
  if (state.currency === 'USD') {
    const usd = (myrAmount / 4.45).toFixed(0);
    return `USD $${usd}`;
  }
  return `RM ${Number(myrAmount).toLocaleString()}`;
}

function toggleCurrency() {
  state.currency = state.currency === 'MYR' ? 'USD' : 'MYR';
  document.getElementById('nav-currency-label').textContent = state.currency;
  showToast(`Currency switched to ${state.currency}`, 'info');
  renderCurrentPage();
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const bgClass = type === 'crimson' ? 'bg-[#880D1E]' : type === 'info' ? 'bg-[#457C9A]' : 'bg-[#1C3657]';
  toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl ${bgClass} text-[#F2FAEE] shadow-xl border border-[#A7DBD7] text-sm font-medium transform transition-all duration-300 translate-y-2 opacity-0`;
  toast.innerHTML = `
    <i class="fa-solid ${type === 'crimson' ? 'fa-heart' : 'fa-circle-check'} text-[#A7DBD7]"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

function isWishlisted(id) {
  return state.wishlist.some(item => item.id === id);
}

function toggleWishlist(id, title, type, location) {
  const idx = state.wishlist.findIndex(item => item.id === id);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed "${title}" from Wishlist`, 'info');
  } else {
    state.wishlist.push({ id, title, type, location });
    showToast(`Saved "${title}" to your Wishlist!`, 'crimson');
  }
  updateHeaderBadges();
  renderCurrentPage();
}

function updateHeaderBadges() {
  const badge = document.getElementById('nav-wishlist-count');
  if (badge) badge.textContent = state.wishlist.length;
  const userLabel = document.getElementById('nav-user-name');
  if (userLabel) {
    userLabel.textContent = state.user.isLoggedIn ? state.user.name.split(' ')[0] + ' ' + (state.user.name.split(' ')[1]?.[0] || '') + '.' : 'Sign In';
  }
}

function navigateTo(mainId, subId = null) {
  if (!SITEMAP[mainId]) return;
  state.activeMain = mainId;
  if (subId && SITEMAP[mainId].subpages.some(s => s.id === subId)) {
    state.activeSub = subId;
  } else {
    state.activeSub = SITEMAP[mainId].subpages[0].id;
  }
  const drawer = document.getElementById('mobile-drawer');
  if (drawer && !drawer.classList.contains('hidden')) {
    drawer.classList.add('hidden');
    document.getElementById('mobile-menu-icon').className = 'fa-solid fa-bars text-lg';
  }
  renderNavigation();
  renderCurrentPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  const icon = document.getElementById('mobile-menu-icon');
  drawer.classList.toggle('hidden');
  icon.className = drawer.classList.contains('hidden') ? 'fa-solid fa-bars text-lg' : 'fa-solid fa-xmark text-lg';
}

function openLightbox(photoId) {
  const photo = TRAVEL_PHOTOS.find(p => p.id === photoId);
  if (!photo) return;
  document.getElementById('lightbox-img').src = photo.url;
  document.getElementById('lightbox-tag').textContent = `${photo.category} • ${photo.location}`;
  document.getElementById('lightbox-title').textContent = photo.title;
  document.getElementById('lightbox-caption').textContent = photo.caption;
  document.getElementById('lightbox-author').textContent = `Captured by ${photo.author}`;
  const modal = document.getElementById('lightbox-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}


function renderNavigation() {
  const desktopNav = document.getElementById('desktop-main-nav');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const subnavBadge = document.getElementById('subnav-section-badge');
  const subnavLinks = document.getElementById('subnav-links');

  desktopNav.innerHTML = Object.values(SITEMAP).map(section => {
    const isActive = state.activeMain === section.id;
    return `
      <button onclick="navigateTo('${section.id}')"
        class="px-3.5 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
          isActive
            ? 'bg-[#880D1E] text-[#F2FAEE] shadow-md border border-[#A7DBD7]/60'
            : 'text-[#F2FAEE]/85 hover:bg-[#457C9A]/35 hover:text-[#F2FAEE]'
        }">
        <i class="fa-solid ${section.icon} text-xs ${isActive ? 'text-[#A7DBD7]' : 'text-[#A7DBD7]/80'}"></i>
        <span>${section.label}</span>
      </button>
    `;
  }).join('');

  const currentSection = SITEMAP[state.activeMain];
  subnavBadge.textContent = currentSection.label;
  subnavLinks.innerHTML = currentSection.subpages.map(sub => {
    const isSubActive = state.activeSub === sub.id;
    return `
      <button onclick="navigateTo('${currentSection.id}', '${sub.id}')"
        class="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
          isSubActive
            ? 'bg-[#F2FAEE] text-[#1C3657] shadow-sm ring-2 ring-[#880D1E]'
            : 'bg-[#1C3657]/35 text-[#F2FAEE] hover:bg-[#1C3657]/60'
        }">
        ${sub.label}
      </button>
    `;
  }).join('');

  mobileDrawer.innerHTML = Object.values(SITEMAP).map(section => {
    const isMainActive = state.activeMain === section.id;
    return `
      <div class="rounded-xl p-3 ${isMainActive ? 'bg-[#457C9A]/30 border border-[#A7DBD7]' : 'bg-[#1C3657] border border-[#457C9A]/30'}">
        <button onclick="navigateTo('${section.id}')" class="w-full flex items-center justify-between font-bold text-sm text-[#F2FAEE] mb-2">
          <span class="flex items-center gap-2"><i class="fa-solid ${section.icon} text-[#A7DBD7]"></i> ${section.label}</span>
          <span class="text-xs text-[#A7DBD7]">${section.subpages.length} views</span>
        </button>
        <div class="flex flex-wrap gap-1.5 pl-5">
          ${section.subpages.map(sub => `
            <button onclick="navigateTo('${section.id}', '${sub.id}')"
              class="px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                isMainActive && state.activeSub === sub.id
                  ? 'bg-[#880D1E] text-[#F2FAEE]'
                  : 'bg-[#F2FAEE]/10 text-[#A7DBD7] hover:bg-[#F2FAEE]/20'
              }">
              ${sub.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}


function renderCurrentPage() {
  const container = document.getElementById('app-content');
  let html = '';

  switch (state.activeMain) {
    case 'homepage':
      html = renderHomepage();
      break;
    case 'explore':
      html = renderExplorePage();
      break;
    case 'experience':
      html = renderExperiencePage();
      break;
    case 'planner':
      html = renderPlannerPage();
      break;
    case 'community':
      html = renderCommunityPage();
      break;
    case 'account':
      html = renderAccountPage();
      break;
  }

  container.innerHTML = `<div class="animate-view">${html}</div>`;
}


function renderHomepage() {
  const query = state.searchQuery.trim().toLowerCase();
  const filteredDest = FEATURED_DESTINATIONS.filter(d =>
    !query ||
    d.name.toLowerCase().includes(query) ||
    d.state.toLowerCase().includes(query) ||
    d.tagline.toLowerCase().includes(query) ||
    d.description.toLowerCase().includes(query)
  );

  return `
    <!-- Hero Section: Introduction & Interactive Search -->
    <section class="songket-pattern text-[#F2FAEE] relative overflow-hidden border-b-4 border-[#A7DBD7]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#457C9A]/35 border border-[#A7DBD7] text-xs sm:text-sm font-semibold text-[#A7DBD7]">
              <span class="w-2 h-2 rounded-full bg-[#880D1E] ring-2 ring-[#F2FAEE]"></span>
              <span>Selamat Datang ke Malaysia • Truly Asia</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-[#F2FAEE]">
              Budayaku — Discover the <span class="text-[#A7DBD7] italic">Soul</span> of Malaysia
            </h1>

            <p class="text-base sm:text-lg text-[#F2FAEE]/90 max-w-2xl leading-relaxed">
              Journey from lantern-lit Peranakan alleys in George Town and crimson forts in Melaka to 130-million-year-old Bornean rainforests, coral islands, and authentic village kitchens.
            </p>

            <!-- Search Bar (Live Filter Destinations & Quick Jump) -->
            <div class="bg-[#F2FAEE] p-2 rounded-2xl shadow-2xl border-2 border-[#A7DBD7] flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div class="flex-1 flex items-center gap-3 px-3 py-2">
                <i class="fa-solid fa-magnifying-glass text-[#457C9A]"></i>
                <input
                  type="text"
                  value="${state.searchQuery.replace(/"/g, '&quot;')}"
                  oninput="state.searchQuery = this.value; renderCurrentPage();"
                  placeholder="Search destinations, states, or heritage (e.g., Penang, Borneo, Melaka)..."
                  class="w-full bg-transparent text-[#1C3657] placeholder-[#457C9A]/70 text-sm sm:text-base focus:outline-none font-medium"
                />
                ${state.searchQuery ? `<button onclick="state.searchQuery=''; renderCurrentPage();" class="text-xs text-[#880D1E] font-bold px-2">Clear</button>` : ''}
              </div>
              <button onclick="document.getElementById('featured-section').scrollIntoView({behavior:'smooth'})"
                class="px-6 py-3 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] font-bold text-sm transition shadow-md flex items-center justify-center gap-2 shrink-0">
                <span>Explore Malaysia</span>
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>

            <!-- Quick Sitemap Jump Pills -->
            <div class="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span class="text-[#A7DBD7] font-semibold">Popular Searches:</span>
              <button onclick="navigateTo('explore', 'food')" class="px-3 py-1 rounded-full bg-[#1C3657] border border-[#457C9A] hover:border-[#A7DBD7] transition">🍜 Local Food Trail</button>
              <button onclick="navigateTo('experience', 'details')" class="px-3 py-1 rounded-full bg-[#1C3657] border border-[#457C9A] hover:border-[#A7DBD7] transition">🎨 Batik Workshops</button>
              <button onclick="navigateTo('planner', 'map')" class="px-3 py-1 rounded-full bg-[#1C3657] border border-[#457C9A] hover:border-[#A7DBD7] transition">🗺️ Interactive Map</button>
              <button onclick="navigateTo('planner', 'budget')" class="px-3 py-1 rounded-full bg-[#1C3657] border border-[#457C9A] hover:border-[#A7DBD7] transition">💰 MYR Budget Tool</button>
            </div>
          </div>

          <!-- Hero Right Visual Card Showcase -->
          <div class="lg:col-span-5">
            <div class="bg-[#F2FAEE] text-[#1C3657] rounded-3xl p-4 shadow-2xl border-2 border-[#A7DBD7] space-y-4">
              <div class="relative rounded-2xl overflow-hidden h-64 sm:h-72 bg-[#1C3657]">
                <video 
  src="images/visit.mp4" 
    autoplay 
  loop 
  muted 
  playsinline 
  class="w-full h-full object-cover">
</video>
                <div class="absolute inset-0 bg-gradient-to-t from-[#1C3657]/90 via-transparent to-transparent"></div>
                <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between text-[#F2FAEE]">
                  <div>
                    <span class="px-2.5 py-0.5 rounded-full bg-[#880D1E] text-[11px] font-bold">13 States & 3 Territories</span>
                    <h3 class="text-lg font-bold mt-1">Peninsular & East Malaysia</h3>
                  </div>
                  <button onclick="navigateTo('planner', 'map')" class="px-3 py-1.5 rounded-xl bg-[#A7DBD7] text-[#1C3657] text-xs font-bold hover:bg-[#F2FAEE] transition">
                    Open Map →
                  </button>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-2.5 rounded-2xl bg-[#A7DBD7]/30 border border-[#A7DBD7]">
                  <div class="text-lg font-extrabold text-[#880D1E]">4+</div>
                  <div class="text-[11px] font-semibold text-[#1C3657]">UNESCO Sites</div>
                </div>
                <div class="p-2.5 rounded-2xl bg-[#A7DBD7]/30 border border-[#A7DBD7]">
                  <div class="text-lg font-extrabold text-[#457C9A]">878</div>
                  <div class="text-[11px] font-semibold text-[#1C3657]">Tropical Islands</div>
                </div>
                <div class="p-2.5 rounded-2xl bg-[#A7DBD7]/30 border border-[#A7DBD7]">
                  <div class="text-lg font-extrabold text-[#1C3657]">100%</div>
                  <div class="text-[11px] font-semibold text-[#1C3657]">Cultural Warmth</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Destinations Showcase -->
    <section id="featured-section" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span class="inline-block px-3 py-1 rounded-full bg-[#A7DBD7]/50 text-[#1C3657] text-xs font-bold uppercase tracking-wider mb-2">Curated Regions</span>
          <h2 class="text-3xl sm:text-4xl font-bold text-[#1C3657]">Featured Malaysian Destinations</h2>
          <p class="text-sm sm:text-base text-[#457C9A] mt-1">Heart your favorite regions to sync them straight to your User Account Wishlist.</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="navigateTo('explore', 'popular')" class="px-4 py-2.5 rounded-xl bg-[#457C9A] hover:bg-[#1C3657] text-[#F2FAEE] text-sm font-semibold transition">
            View All Places →
          </button>
        </div>
      </div>

      ${filteredDest.length === 0 ? `
        <div class="bg-white rounded-2xl border-2 border-[#A7DBD7] p-10 text-center">
          <p class="text-lg font-bold text-[#1C3657]">No destinations match "${state.searchQuery}"</p>
          <button onclick="state.searchQuery=''; renderCurrentPage();" class="mt-3 px-4 py-2 rounded-xl bg-[#880D1E] text-[#F2FAEE] text-sm font-semibold">Reset Search</button>
        </div>
      ` : `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${filteredDest.map(dest => {
            const saved = isWishlisted(dest.id);
            return `
              <article class="bg-white rounded-3xl overflow-hidden border-2 border-[#A7DBD7]/80 hover:border-[#457C9A] shadow-md hover:shadow-xl transition flex flex-col">
                <div class="relative h-52 bg-[#1C3657]">
                  <img src="${dest.image}" onerror="this.src='https://placehold.co/800x500/457C9A/F2FAEE?text=${encodeURIComponent(dest.name)}'" alt="${dest.name}" class="w-full h-full object-cover" />
                  <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1C3657]/90 text-[#A7DBD7] text-xs font-bold border border-[#A7DBD7]/40">${dest.badge}</span>
                  <button onclick="toggleWishlist('${dest.id}', '${dest.name.replace(/'/g, "\\'")}', 'Destination', '${dest.state}')"
                    class="absolute top-3 right-3 w-10 h-10 rounded-full ${saved ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-[#F2FAEE]/95 text-[#1C3657]'} shadow-md flex items-center justify-center hover:scale-110 transition"
                    title="${saved ? 'Saved in Wishlist' : 'Save to Wishlist'}">
                    <i class="fa-${saved ? 'solid' : 'regular'} fa-heart"></i>
                  </button>
                  <div class="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#F2FAEE]/95 text-[#1C3657] text-xs font-bold">
                    <i class="fa-solid fa-location-dot text-[#880D1E] mr-1"></i>${dest.state}
                  </div>
                </div>
                <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p class="text-xs font-bold uppercase tracking-wider text-[#457C9A]">${dest.tagline}</p>
                    <h3 class="text-xl font-bold text-[#1C3657] mt-1">${dest.name}</h3>
                    <p class="text-sm text-[#1C3657]/80 mt-2 leading-relaxed">${dest.description}</p>
                  </div>
                  <div class="pt-3 border-t border-[#A7DBD7]/50 flex items-center justify-between">
                    <div class="text-xs">
                      <span class="text-[#457C9A] block">Est. Daily Budget</span>
                      <span class="font-bold text-sm text-[#1C3657]">From ${formatPrice(dest.priceFromMYR)}</span>
                    </div>
                    <div class="flex gap-2">
                      <button onclick="quickAddSchedule('${dest.name.replace(/'/g, "\\'")}', 'Full Day Cultural & Sightseeing Exploration')"
                        class="px-3 py-2 rounded-xl bg-[#A7DBD7]/45 hover:bg-[#A7DBD7] text-[#1C3657] text-xs font-bold transition" title="Add to Schedule">
                        <i class="fa-solid fa-calendar-plus"></i>
                      </button>
                      <button onclick="navigateTo('explore', 'popular')"
                        class="px-3.5 py-2 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] text-xs font-bold transition">
                        Discover
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    </section>

    <!-- 5 Main Pillars Sitemap Preview Cards -->
    <section class="bg-[#A7DBD7]/25 border-y-2 border-[#A7DBD7] py-14 batik-subtle">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10">
          <span class="inline-block px-3 py-1 rounded-full bg-[#1C3657] text-[#A7DBD7] text-xs font-bold uppercase tracking-wider mb-2">Complete Travel Ecosystem</span>
          <h2 class="text-3xl font-bold text-[#1C3657]">Plan, Immerse & Connect Across Malaysia</h2>
          <p class="text-sm text-[#457C9A] mt-2">Navigate seamlessly across all five Budayaku pillars and 20 interactive tools.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          ${[
            { main: 'explore', sub: 'popular', num: '01', title: 'Explore', icon: 'fa-compass', desc: 'Popular landmarks, historical forts, rainforest adventures & street food.', accent: 'bg-[#880D1E]' },
            { main: 'experience', sub: 'hosts', num: '02', title: 'Experience', icon: 'fa-hands-holding-circle', desc: 'Meet verified Batik, Nyonya & Bornean hosts and book workshops.', accent: 'bg-[#457C9A]' },
            { main: 'planner', sub: 'schedule', num: '03', title: 'Trip Planner', icon: 'fa-map-location-dot', desc: 'Build schedules, calculate MYR budgets, explore map & monsoon guide.', accent: 'bg-[#1C3657]' },
            { main: 'community', sub: 'reviews', num: '04', title: 'Community', icon: 'fa-users', desc: 'Read traveler reviews, browse photo galleries, tips & hidden gems.', accent: 'bg-[#457C9A]' },
            { main: 'account', sub: 'bookings', num: '05', title: 'User Account', icon: 'fa-user-shield', desc: 'Manage bookings, saved itineraries, wishlist items & preferences.', accent: 'bg-[#880D1E]' }
          ].map(card => `
            <div onclick="navigateTo('${card.main}', '${card.sub}')"
              class="cursor-pointer bg-[#F2FAEE] hover:bg-white rounded-2xl p-5 border-2 border-[#A7DBD7] hover:border-[#880D1E] shadow-sm hover:shadow-lg transition flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <span class="w-10 h-10 rounded-xl ${card.accent} text-[#F2FAEE] flex items-center justify-center shadow">
                    <i class="fa-solid ${card.icon}"></i>
                  </span>
                  <span class="font-display text-2xl font-bold text-[#457C9A]/40 group-hover:text-[#880D1E] transition">${card.num}</span>
                </div>
                <h3 class="text-lg font-bold text-[#1C3657]">${card.title}</h3>
                <p class="text-xs text-[#1C3657]/75 mt-1.5 leading-relaxed">${card.desc}</p>
              </div>
              <div class="mt-4 pt-3 border-t border-[#A7DBD7]/60 flex items-center justify-between text-xs font-bold text-[#880D1E]">
                <span>Open ${card.title}</span>
                <i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderExplorePage() {
  const sub = state.activeSub;

  if (sub === 'popular') {
    const regions = ['All', 'Peninsular West', 'Peninsular East', 'Borneo'];
    const list = POPULAR_PLACES.filter(p => state.exploreRegionFilter === 'All' || p.region === state.exploreRegionFilter);
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Explore • Subpage 1.1</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Popular Places in Malaysia</h1>
            <p class="text-sm text-[#457C9A] mt-1">Iconic skylines, sacred limestone caves, tropical marine parks, and UNESCO heritage zones.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${regions.map(r => `
              <button onclick="state.exploreRegionFilter='${r}'; renderCurrentPage();"
                class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${state.exploreRegionFilter === r ? 'bg-[#880D1E] text-[#F2FAEE] shadow' : 'bg-white text-[#1C3657] border border-[#A7DBD7] hover:bg-[#A7DBD7]/30'}">
                ${r}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${list.map(place => {
            const saved = isWishlisted(place.id);
            return `
              <div class="bg-white rounded-3xl overflow-hidden border-2 border-[#A7DBD7] shadow-md flex flex-col justify-between">
                <div>
                  <div class="relative h-48 bg-[#1C3657]">
                    <img src="${place.image}" onerror="this.src='https://placehold.co/800x450/1C3657/F2FAEE?text=${encodeURIComponent(place.name)}'" alt="${place.name}" class="w-full h-full object-cover" />
                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1C3657]/90 text-[#A7DBD7] text-xs font-bold">${place.tag}</span>
                    <button onclick="toggleWishlist('${place.id}', '${place.name.replace(/'/g, "\\'")}', 'Popular Place', '${place.state}')"
                      class="absolute top-3 right-3 w-9 h-9 rounded-full ${saved ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-[#F2FAEE] text-[#1C3657]'} flex items-center justify-center shadow">
                      <i class="fa-${saved ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                  </div>
                  <div class="p-5">
                    <div class="flex items-center justify-between text-xs font-bold text-[#457C9A]">
                      <span><i class="fa-solid fa-map-pin text-[#880D1E] mr-1"></i>${place.state} • ${place.region}</span>
                      <span class="text-[#1C3657]"><i class="fa-solid fa-star text-[#880D1E]"></i> ${place.rating}</span>
                    </div>
                    <h3 class="text-xl font-bold text-[#1C3657] mt-1">${place.name}</h3>
                    <p class="text-sm text-[#1C3657]/80 mt-2 leading-relaxed">${place.desc}</p>
                  </div>
                </div>
                <div class="px-5 pb-5 pt-2 flex gap-2">
                  <button onclick="quickAddSchedule('${place.state}', '${place.name.replace(/'/g, "\\'")}')"
                    class="flex-1 py-2.5 rounded-xl bg-[#457C9A] hover:bg-[#1C3657] text-[#F2FAEE] text-xs font-bold transition">
                    + Add to Trip Schedule
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (sub === 'historical') {
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Explore • Subpage 1.2</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Historical Places & Heritage Timeline</h1>
          <p class="text-sm text-[#457C9A] mt-1">Trace five centuries of maritime spice routes, sultanates, colonial architecture, and Bornean indigenous traditions.</p>
        </div>

        <div class="space-y-6">
          ${HISTORICAL_PLACES.map(item => `
            <div class="bg-white rounded-3xl border-2 border-[#A7DBD7] overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
              <div class="lg:col-span-4 h-56 lg:h-auto relative bg-[#1C3657]">
                <img src="${item.image}" onerror="this.src='https://placehold.co/800x500/1C3657/A7DBD7?text=${encodeURIComponent(item.name)}'" alt="${item.name}" class="w-full h-full object-cover" />
                <span class="absolute top-3 left-3 px-3 py-1 rounded-xl bg-[#880D1E] text-[#F2FAEE] text-xs font-extrabold shadow">${item.era}</span>
              </div>
              <div class="lg:col-span-8 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div class="flex flex-wrap items-center gap-2 text-xs font-bold text-[#457C9A]">
                    <span class="px-2.5 py-1 rounded-lg bg-[#A7DBD7]/35 text-[#1C3657]">${item.dynasty}</span>
                    <span>• <i class="fa-solid fa-location-dot text-[#880D1E]"></i> ${item.location}</span>
                  </div>
                  <h3 class="text-2xl font-bold text-[#1C3657] mt-2">${item.name}</h3>
                  <p class="text-sm sm:text-base text-[#1C3657]/85 mt-2 leading-relaxed">${item.story}</p>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#A7DBD7]/50">
                  <button onclick="toggleWishlist('${item.id}', '${item.name.replace(/'/g, "\\'")}', 'Historical Site', '${item.location}')"
                    class="px-4 py-2 rounded-xl border border-[#457C9A] text-xs font-bold text-[#1C3657] hover:bg-[#A7DBD7]/30 transition">
                    <i class="fa-solid fa-heart text-[#880D1E] mr-1"></i> ${isWishlisted(item.id) ? 'Saved in Wishlist' : 'Save Heritage Site'}
                  </button>
                  <button onclick="quickAddSchedule('${item.location}', 'Heritage Visit: ${item.name.replace(/'/g, "\\'")}')"
                    class="px-4 py-2 rounded-xl bg-[#1C3657] hover:bg-[#880D1E] text-[#F2FAEE] text-xs font-bold transition">
                    Add to Itinerary →
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

   
  if (sub === 'adventure') {
        const ADVENTURE_SLIDER_PHOTOS = [
      {
        id: 'adv-ph-1',
        title: 'Sipadan Coral Wall Diving',
        category: 'Diving',
        location: 'Semporna, Sabah',
        url: 'images/sipadan.jpeg', 
        caption: 'Swimming alongside sea turtles and barracuda schools.'
      },
      {
        id: 'adv-ph-2',
        title: 'Mount Kinabalu Sunrise',
        category: 'Trekking',
        location: 'Ranau, Sabah',
        url: 'images/kinabalu.jpeg',
        caption: 'Golden dawn above the clouds at 4,095m.'
      },
      {
        id: 'adv-ph-3',
        title: 'Taman Negara Canopy Walk',
        category: 'Rainforest',
        location: 'Jerantut, Pahang',
        url: 'images/canopy.jpg',
        caption: '40 meters above the 130-million-year-old jungle floor.'
      },
      {
        id: 'adv-ph-4',
        title: 'Kiulu White Water Rafting',
        category: 'River Rapids',
        location: 'Tamparuli, Sabah',
        url: 'images/rafting.jpeg',
        caption: 'Paddling through lush bamboo valleys.'
      }
    ];

   
    const sliderPhotos = [...ADVENTURE_SLIDER_PHOTOS, ...ADVENTURE_SLIDER_PHOTOS];

    return `
     
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Explore • Subpage 1.3</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Adventure Activities Across Rainforest & Reef</h1>
          <p class="text-sm text-[#457C9A] mt-1">From granite summit climbs in Sabah to ancient canopy walks in Pahang and subterranean caverns in Sarawak.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${ADVENTURE_ACTIVITIES.map(adv => `
            <div class="bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md flex flex-col justify-between space-y-5">
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="px-3 py-1 rounded-full bg-[#1C3657] text-[#A7DBD7] text-xs font-bold">${adv.difficulty}</span>
                  <span class="text-xs font-bold text-[#457C9A]"><i class="fa-regular fa-clock mr-1"></i>${adv.duration}</span>
                </div>
                <h3 class="text-2xl font-bold text-[#1C3657] mt-3">${adv.title}</h3>
                <p class="text-xs font-bold text-[#880D1E] mt-1"><i class="fa-solid fa-location-dot mr-1"></i>${adv.location} • ${adv.highlight}</p>
                <p class="text-sm text-[#1C3657]/85 mt-3 leading-relaxed">${adv.desc}</p>
              </div>
              <div class="pt-4 border-t border-[#A7DBD7]/60 flex items-center justify-between">
                <div>
                  <span class="text-[11px] text-[#457C9A] block">Guided Package</span>
                  <span class="text-lg font-extrabold text-[#1C3657]">${formatPrice(adv.priceMYR)}</span>
                </div>
                <div class="flex gap-2">
                  <button onclick="quickAddSchedule('${adv.location}', '${adv.title.replace(/'/g, "\\'")}')"
                    class="px-3.5 py-2.5 rounded-xl bg-[#A7DBD7]/50 hover:bg-[#A7DBD7] text-[#1C3657] text-xs font-bold transition">
                    + Schedule
                  </button>
                  <button onclick="navigateTo('experience', 'booking')"
                    class="px-4 py-2.5 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] text-xs font-bold transition">
                    Inquire & Book
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

     
      <section class="w-full bg-[#1C3657] border-t-4 border-[#A7DBD7] py-12 mt-8 overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#880D1E] text-[#F2FAEE] text-xs font-bold uppercase tracking-wider">Live Visual Moments</span>
            <h2 class="text-2xl sm:text-3xl font-bold text-[#F2FAEE] mt-2">Malaysia Adventure & Nature Gallery</h2>
          </div>
          <p class="text-xs text-[#A7DBD7]">Hover to pause</p>
        </div>

        <div class="adventure-marquee-wrapper w-full overflow-hidden">
          <div class="adventure-marquee-track gap-5 px-3">
            ${sliderPhotos.map(photo => `
              <div class="group relative w-72 sm:w-80 h-52 rounded-2xl overflow-hidden border-2 border-[#A7DBD7]/70 hover:border-[#880D1E] shadow-lg shrink-0 bg-[#162b46]">
                <img src="${photo.url}"
                  onerror="this.src='https://placehold.co/600x400/1C3657/F2FAEE?text=${encodeURIComponent(photo.title)}'"
                  alt="${photo.title}"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#1C3657]/95 via-[#1C3657]/20 to-transparent"></div>
                <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#1C3657]/85 text-[#A7DBD7] text-[11px] font-bold border border-[#A7DBD7]/40">
                  ${photo.category}
                </span>
                <div class="absolute bottom-3 left-3 right-3 text-[#F2FAEE]">
                  <h4 class="font-bold text-sm truncate">${photo.title}</h4>
                  <p class="text-[11px] text-[#A7DBD7] truncate"><i class="fa-solid fa-location-dot text-[#880D1E] mr-1"></i>${photo.location}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  const spiceFilters = ['All', 'Mild (0-2)', 'Spicy (3+)'];
  const filteredFoods = LOCAL_FOODS.filter(f => {
    if (state.foodSpiceFilter === 'Mild (0-2)') return f.spice <= 2;
    if (state.foodSpiceFilter === 'Spicy (3+)') return f.spice >= 3;
    return true;
  });
  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Explore • Subpage 1.4</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Malaysian Local Food & Hawker Trail</h1>
          <p class="text-sm text-[#457C9A] mt-1">A delicious convergence of Malay spices, Chinese wok hei, Indian curries, and Bornean herbs.</p>
        </div>
        <div class="flex gap-2">
          ${spiceFilters.map(sf => `
            <button onclick="state.foodSpiceFilter='${sf}'; renderCurrentPage();"
              class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${state.foodSpiceFilter === sf ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-white text-[#1C3657] border border-[#A7DBD7]'}">
              ${sf}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filteredFoods.map(food => {
          const saved = isWishlisted(food.id);
          const chilies = food.spice === 0 ? '<span class="text-[#457C9A]">Sweet / Non-Spicy</span>' : '🌶️'.repeat(food.spice);
          return `
            <div class="bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md flex flex-col justify-between space-y-4">
              <div>
                <div class="flex items-center justify-between">
                  <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/45 text-[#1C3657] text-xs font-bold">${food.category}</span>
                  <button onclick="toggleWishlist('${food.id}', '${food.name.replace(/'/g, "\\'")}', 'Local Food', '${food.origin}')"
                    class="w-9 h-9 rounded-full ${saved ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-[#F2FAEE] text-[#1C3657]'} border border-[#A7DBD7] flex items-center justify-center">
                    <i class="fa-${saved ? 'solid' : 'regular'} fa-heart"></i>
                  </button>
                </div>
                <h3 class="text-xl font-bold text-[#1C3657] mt-3">${food.name}</h3>
                <p class="text-xs font-semibold text-[#457C9A] mt-0.5"><i class="fa-solid fa-location-dot text-[#880D1E] mr-1"></i>${food.origin}</p>
                <p class="text-sm text-[#1C3657]/85 mt-3 leading-relaxed">${food.desc}</p>
              </div>
              <div class="pt-3 border-t border-[#A7DBD7]/50 flex items-center justify-between text-xs font-bold">
                <span>Spice: ${chilies}</span>
                <span class="px-2.5 py-1 rounded-lg bg-[#1C3657] text-[#F2FAEE]">${food.priceRange}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}


function renderExperiencePage() {
  const sub = state.activeSub;

  if (sub === 'hosts') {
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Experience • Subpage 2.1</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Verified Malaysian Cultural Hosts</h1>
          <p class="text-sm text-[#457C9A] mt-1">Learn directly from master batik artisans, heritage Peranakan chefs, and indigenous Bornean storytellers.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${LOCAL_HOSTS.map(host => `
            <div class="bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md flex flex-col justify-between space-y-5">
              <div class="flex items-start gap-4">
                <div class="w-16 h-16 rounded-2xl bg-[#1C3657] text-[#A7DBD7] border-2 border-[#880D1E] flex items-center justify-center font-display text-2xl font-bold shrink-0">
                  ${host.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div class="flex-1">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-xl font-bold text-[#1C3657]">${host.name}</h3>
                    <span class="px-2.5 py-1 rounded-full bg-[#A7DBD7]/45 text-[#1C3657] text-xs font-bold">
                      <i class="fa-solid fa-star text-[#880D1E]"></i> ${host.rating} (${host.reviews})
                    </span>
                  </div>
                  <p class="text-sm font-bold text-[#880D1E]">${host.role}</p>
                  <p class="text-xs text-[#457C9A] mt-0.5"><i class="fa-solid fa-location-dot mr-1"></i>${host.location} • ${host.years} yrs mastery</p>
                </div>
              </div>
              <p class="text-sm text-[#1C3657]/85 leading-relaxed">${host.bio}</p>
              <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#A7DBD7]/50">
                <div class="flex flex-wrap gap-1.5">
                  ${host.languages.map(lang => `<span class="px-2.5 py-1 rounded-lg bg-[#F2FAEE] border border-[#A7DBD7] text-xs font-semibold text-[#1C3657]">${lang}</span>`).join('')}
                </div>
                <button onclick="state.selectedExpId='${host.expId}'; navigateTo('experience', 'details');"
                  class="px-4 py-2.5 rounded-xl bg-[#457C9A] hover:bg-[#1C3657] text-[#F2FAEE] text-xs font-bold transition">
                  View Host Experience →
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sub === 'details') {
    const currentExp = EXPERIENCES_DATA.find(e => e.id === state.selectedExpId) || EXPERIENCES_DATA[0];
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Experience • Subpage 2.2</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Cultural Experience Details</h1>
          </div>
          <div class="flex flex-wrap gap-2">
            ${EXPERIENCES_DATA.map(exp => `
              <button onclick="state.selectedExpId='${exp.id}'; renderCurrentPage();"
                class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${state.selectedExpId === exp.id ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-white text-[#1C3657] border border-[#A7DBD7]'}">
                ${exp.title.split(':')[0].slice(0, 24)}...
              </button>
            `).join('')}
          </div>
        </div>

        <div class="bg-white rounded-3xl border-2 border-[#A7DBD7] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div class="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full bg-[#880D1E] text-[#F2FAEE] text-xs font-bold">Small Group Workshop</span>
              <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/50 text-[#1C3657] text-xs font-bold"><i class="fa-regular fa-clock mr-1"></i>${currentExp.duration}</span>
              <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/50 text-[#1C3657] text-xs font-bold"><i class="fa-solid fa-users mr-1"></i>${currentExp.groupSize}</span>
            </div>

            <div>
              <h2 class="text-2xl sm:text-3xl font-bold text-[#1C3657]">${currentExp.title}</h2>
              <p class="text-base font-semibold text-[#457C9A] mt-2">${currentExp.tagline}</p>
            </div>

            <div class="space-y-3">
              <h3 class="text-lg font-bold text-[#1C3657]">What You Will Experience & Inclusions:</h3>
              <ul class="space-y-2.5">
                ${currentExp.highlights.map(h => `
                  <li class="flex items-start gap-3 text-sm text-[#1C3657]/90">
                    <span class="w-5 h-5 rounded-full bg-[#A7DBD7] text-[#1C3657] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                    <span>${h}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>

          <div class="lg:col-span-5 bg-[#1C3657] text-[#F2FAEE] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <span class="text-xs uppercase tracking-widest text-[#A7DBD7] font-bold">Hosted By</span>
              <div class="p-4 rounded-2xl bg-[#457C9A]/25 border border-[#A7DBD7]/40">
                <div class="font-bold text-lg text-[#F2FAEE]">${currentExp.hostName}</div>
                <div class="text-xs text-[#A7DBD7] mt-0.5"><i class="fa-solid fa-location-dot mr-1"></i>${currentExp.location}</div>
                <button onclick="navigateTo('experience', 'hosts')" class="mt-3 text-xs font-bold text-[#A7DBD7] underline hover:text-[#F2FAEE]">
                  Read Host Story →
                </button>
              </div>

              <div class="p-4 rounded-2xl bg-[#F2FAEE] text-[#1C3657]">
                <div class="text-xs font-bold text-[#457C9A] uppercase">Workshop Rate</div>
                <div class="text-3xl font-extrabold text-[#1C3657] mt-1">${formatPrice(currentExp.priceMYR)} <span class="text-xs font-normal text-[#457C9A]">/ person</span></div>
                <p class="text-xs text-[#1C3657]/75 mt-1">All materials, artisan tools & traditional refreshments included.</p>
              </div>
            </div>

            <button onclick="navigateTo('experience', 'booking')"
              class="w-full py-3.5 rounded-2xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] font-bold text-sm sm:text-base shadow-lg transition flex items-center justify-center gap-2">
              <span>Proceed to Booking</span>
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const selectedExp = EXPERIENCES_DATA.find(e => e.id === state.selectedExpId) || EXPERIENCES_DATA[0];
  return `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Experience • Subpage 2.3</span>
        <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Reserve Your Cultural Experience</h1>
        <p class="text-sm text-[#457C9A] mt-1">Instant confirmation synced directly to your User Account → My Bookings dashboard.</p>
      </div>

      <form onsubmit="handleBookingSubmit(event)" class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#A7DBD7] shadow-xl grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-bold uppercase text-[#1C3657] mb-1.5">Select Experience</label>
            <select id="book-exp-select" onchange="state.selectedExpId=this.value; renderCurrentPage();"
              class="w-full p-3 rounded-xl bg-[#F2FAEE] border-2 border-[#A7DBD7] text-sm font-semibold text-[#1C3657] focus:outline-none focus:border-[#457C9A]">
              ${EXPERIENCES_DATA.map(e => `
                <option value="${e.id}" ${e.id === selectedExp.id ? 'selected' : ''}>${e.title} (${formatPrice(e.priceMYR)})</option>
              `).join('')}
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold uppercase text-[#1C3657] mb-1.5">Preferred Date</label>
              <input id="book-date" type="date" value="2026-12-22" required
                class="w-full p-3 rounded-xl bg-[#F2FAEE] border-2 border-[#A7DBD7] text-sm font-semibold text-[#1C3657]" />
            </div>
            <div>
              <label class="block text-xs font-bold uppercase text-[#1C3657] mb-1.5">Guests</label>
              <input id="book-guests" type="number" min="1" max="10" value="2" oninput="updateBookingPreview()" required
                class="w-full p-3 rounded-xl bg-[#F2FAEE] border-2 border-[#A7DBD7] text-sm font-semibold text-[#1C3657]" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase text-[#1C3657] mb-1.5">Cultural Add-on</label>
            <select id="book-addon" onchange="updateBookingPreview()"
              class="w-full p-3 rounded-xl bg-[#F2FAEE] border-2 border-[#A7DBD7] text-sm font-semibold text-[#1C3657]">
              <option value="0|Standard Workshop Kit">No Add-on (Standard Workshop Kit Included)</option>
              <option value="45|Hotel Heritage Transfer">Hotel Heritage Transfer (+RM 45)</option>
              <option value="65|Artisan Take-Home Gift Box">Artisan Take-Home Gift Box (+RM 65)</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase text-[#1C3657] mb-1.5">Dietary or Accessibility Notes</label>
            <input id="book-notes" type="text" placeholder="e.g., Halal preference, vegetarian, left-handed canting..."
              class="w-full p-3 rounded-xl bg-[#F2FAEE] border-2 border-[#A7DBD7] text-sm text-[#1C3657]" />
          </div>
        </div>

        <div class="bg-[#1C3657] text-[#F2FAEE] rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div class="space-y-3">
            <span class="text-xs font-bold uppercase tracking-wider text-[#A7DBD7]">Reservation Summary</span>
            <h3 class="text-xl font-bold">${selectedExp.title}</h3>
            <p class="text-xs text-[#A7DBD7]">Host: ${selectedExp.hostName} • ${selectedExp.location}</p>
            <div class="border-t border-[#457C9A]/40 pt-3 space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-[#A7DBD7]">Base Rate (${formatPrice(selectedExp.priceMYR)} × <span id="preview-guests">2</span>)</span>
                <span id="preview-subtotal" class="font-bold">${formatPrice(selectedExp.priceMYR * 2)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-[#A7DBD7]">Selected Add-on</span>
                <span id="preview-addon" class="font-bold">${formatPrice(0)}</span>
              </div>
              <div class="flex justify-between text-lg font-extrabold text-[#A7DBD7] border-t border-[#457C9A]/40 pt-2">
                <span>Total Due</span>
                <span id="preview-total">${formatPrice(selectedExp.priceMYR * 2)}</span>
              </div>
            </div>
          </div>

          <button type="submit"
            class="w-full py-3.5 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] font-bold text-sm shadow-lg transition">
            Confirm & Save to My Bookings ✓
          </button>
        </div>
      </form>
    </div>
  `;
}

function updateBookingPreview() {
  const selectedExp = EXPERIENCES_DATA.find(e => e.id === state.selectedExpId) || EXPERIENCES_DATA[0];
  const guests = Math.max(1, parseInt(document.getElementById('book-guests')?.value || '1', 10));
  const addonVal = document.getElementById('book-addon')?.value || '0|None';
  const addonPrice = parseInt(addonVal.split('|')[0], 10) || 0;
  const subtotal = selectedExp.priceMYR * guests;
  const total = subtotal + addonPrice;
  if (document.getElementById('preview-guests')) document.getElementById('preview-guests').textContent = guests;
  if (document.getElementById('preview-subtotal')) document.getElementById('preview-subtotal').textContent = formatPrice(subtotal);
  if (document.getElementById('preview-addon')) document.getElementById('preview-addon').textContent = formatPrice(addonPrice);
  if (document.getElementById('preview-total')) document.getElementById('preview-total').textContent = formatPrice(total);
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const selectedExp = EXPERIENCES_DATA.find(e => e.id === state.selectedExpId) || EXPERIENCES_DATA[0];
  const date = document.getElementById('book-date').value;
  const guests = Math.max(1, parseInt(document.getElementById('book-guests').value, 10));
  const addonParts = document.getElementById('book-addon').value.split('|');
  const addonPrice = parseInt(addonParts[0], 10) || 0;
  const addonLabel = addonParts[1];
  const totalMYR = selectedExp.priceMYR * guests + addonPrice;

  state.bookings.unshift({
    id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
    expId: selectedExp.id,
    title: selectedExp.title,
    host: selectedExp.hostName,
    location: selectedExp.location,
    date,
    guests,
    addon: addonLabel,
    totalMYR,
    status: 'Confirmed'
  });

  showToast('Booking confirmed! Redirecting to My Bookings...', 'success');
  navigateTo('account', 'bookings');
}


function renderPlannerPage() {
  const sub = state.activeSub;

  if (sub === 'schedule') {
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Trip Planner • Subpage 3.1</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Create Malaysia Itinerary Schedule</h1>
            <p class="text-sm text-[#457C9A] mt-1">Organize your day-by-day route across Peninsular & Bornean cities. Automatically syncs with User Account → My Schedule.</p>
          </div>
          <button onclick="navigateTo('account', 'myschedule')" class="px-4 py-2.5 rounded-xl bg-[#1C3657] text-[#F2FAEE] text-xs font-bold">
            View Saved Schedule (${state.schedule.length}) →
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onsubmit="handleAddSchedule(event)" class="lg:col-span-5 bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md space-y-4 h-fit">
            <h3 class="text-xl font-bold text-[#1C3657]">Add Itinerary Stop</h3>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#1C3657] mb-1">Day</label>
                <select id="sch-day" class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold">
                  <option>Day 1</option><option>Day 2</option><option>Day 3</option><option>Day 4</option><option>Day 5</option><option>Day 6</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#1C3657] mb-1">Time</label>
                <input id="sch-time" type="time" value="14:00" required class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-[#1C3657] mb-1">City / Region</label>
              <input id="sch-city" type="text" placeholder="e.g., George Town, Penang" required class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#1C3657] mb-1">Activity / Landmark</label>
              <input id="sch-activity" type="text" placeholder="e.g., Kek Lok Si Temple & Assam Laksa" required class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#1C3657] mb-1">Travel Notes</label>
              <input id="sch-notes" type="text" placeholder="e.g., Take Grab from Armenian Street" class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm" />
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] font-bold text-sm transition shadow">
              + Add to Schedule
            </button>
          </form>

          <div class="lg:col-span-7 space-y-3">
            ${state.schedule.map(item => `
              <div class="bg-white rounded-2xl p-4 border-2 border-[#A7DBD7] flex items-center justify-between gap-4 shadow-sm">
                <div class="flex items-start gap-3.5">
                  <div class="px-3 py-2 rounded-xl bg-[#1C3657] text-[#A7DBD7] text-center shrink-0">
                    <div class="text-xs font-extrabold">${item.day}</div>
                    <div class="text-[11px] text-[#F2FAEE]">${item.time}</div>
                  </div>
                  <div>
                    <span class="text-xs font-bold text-[#880D1E] uppercase">${item.city}</span>
                    <h4 class="text-base font-bold text-[#1C3657]">${item.activity}</h4>
                    ${item.notes ? `<p class="text-xs text-[#457C9A] mt-0.5">${item.notes}</p>` : ''}
                  </div>
                </div>
                <button onclick="removeScheduleItem('${item.id}')" class="p-2 rounded-xl text-[#880D1E] hover:bg-[#880D1E]/10 transition" title="Remove">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (sub === 'budget') {
    const b = state.budget;
    const categories = [
      { key: 'flights', label: 'Domestic / Intl Flights', color: '#1C3657' },
      { key: 'accommodation', label: 'Hotels & Heritage Stays', color: '#457C9A' },
      { key: 'food', label: 'Hawker Food & Cafes', color: '#880D1E' },
      { key: 'transport', label: 'Grab, LRT & Ferries', color: '#A7DBD7' },
      { key: 'activities', label: 'Cultural Workshops & Parks', color: '#2b547e' },
      { key: 'souvenirs', label: 'Batik, White Coffee & Gifts', color: '#b32438' }
    ];
    const totalMYR = categories.reduce((sum, c) => sum + Number(b[c.key] || 0), 0);
    const perPersonPerDay = Math.round(totalMYR / Math.max(1, b.days * b.travelers));

    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Trip Planner • Subpage 3.2</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Interactive Malaysia Travel Budget Calculator</h1>
          <p class="text-sm text-[#457C9A] mt-1">Adjust trip duration, travelers, and category estimates in MYR (or toggle USD in the top bar).</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md space-y-5">
            <div class="grid grid-cols-2 gap-4 pb-4 border-b border-[#A7DBD7]/60">
              <div>
                <label class="block text-xs font-bold uppercase text-[#1C3657] mb-1">Duration (Days): <span class="text-[#880D1E]">${b.days}</span></label>
                <input type="range" min="1" max="21" value="${b.days}" oninput="state.budget.days=Number(this.value); renderCurrentPage();" class="w-full accent-[#880D1E]" />
              </div>
              <div>
                <label class="block text-xs font-bold uppercase text-[#1C3657] mb-1">Travelers: <span class="text-[#880D1E]">${b.travelers}</span></label>
                <input type="range" min="1" max="10" value="${b.travelers}" oninput="state.budget.travelers=Number(this.value); renderCurrentPage();" class="w-full accent-[#457C9A]" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${categories.map(cat => `
                <div class="p-3.5 rounded-2xl bg-[#F2FAEE] border border-[#A7DBD7]">
                  <div class="flex justify-between text-xs font-bold text-[#1C3657] mb-1.5">
                    <span>${cat.label}</span>
                    <span class="text-[#880D1E]">${formatPrice(b[cat.key])}</span>
                  </div>
                  <input type="number" min="0" step="50" value="${b[cat.key]}"
                    onchange="state.budget['${cat.key}']=Math.max(0, Number(this.value)); renderCurrentPage();"
                    class="w-full p-2 rounded-lg bg-white border border-[#A7DBD7] text-sm font-bold text-[#1C3657]" />
                </div>
              `).join('')}
            </div>
          </div>

          <div class="lg:col-span-5 bg-[#1C3657] text-[#F2FAEE] rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#A7DBD7]">Estimated Trip Total</span>
              <div class="text-4xl font-extrabold text-[#F2FAEE] mt-1">${formatPrice(totalMYR)}</div>
              <p class="text-xs text-[#A7DBD7] mt-1">≈ ${formatPrice(perPersonPerDay)} per traveler / day (${b.days} days, ${b.travelers} guests)</p>

              <div class="mt-6">
                <div class="text-xs font-bold text-[#A7DBD7] mb-2">Expense Allocation Breakdown</div>
                <div class="h-5 w-full rounded-full overflow-hidden flex bg-[#457C9A]/30 border border-[#A7DBD7]/50">
                  ${categories.map(cat => {
                    const pct = totalMYR > 0 ? (b[cat.key] / totalMYR) * 100 : 0;
                    return `<div style="width:${pct}%; background:${cat.color}" title="${cat.label}: ${pct.toFixed(0)}%"></div>`;
                  }).join('')}
                </div>
                <div class="mt-4 space-y-2">
                  ${categories.map(cat => {
                    const pct = totalMYR > 0 ? Math.round((b[cat.key] / totalMYR) * 100) : 0;
                    return `
                      <div class="flex items-center justify-between text-xs">
                        <span class="flex items-center gap-2">
                          <span class="w-3 h-3 rounded-sm inline-block border border-white/40" style="background:${cat.color}"></span>
                          ${cat.label}
                        </span>
                        <span class="font-bold text-[#A7DBD7]">${pct}% (${formatPrice(b[cat.key])})</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-[#457C9A]/30 border border-[#A7DBD7]/40 text-xs text-[#F2FAEE]">
              💡 <strong>Malaysia Value Tip:</strong> Hawker meals average RM 8–15, while Grab rides across town typically cost RM 8–22.
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (sub === 'map') {
    const activePin = MAP_PINS.find(p => p.id === state.selectedMapPinId) || MAP_PINS[3];
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Trip Planner • Subpage 3.3</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Interactive Map of Peninsular Malaysia & Borneo</h1>
          <p class="text-sm text-[#457C9A] mt-1">Click any destination beacon across the South China Sea to inspect regional highlights and add directly to your schedule.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-8 bg-[#1C3657] rounded-3xl p-4 sm:p-6 border-2 border-[#A7DBD7] shadow-xl relative overflow-hidden">
            <div class="flex items-center justify-between text-xs text-[#A7DBD7] mb-2">
              <span class="font-bold uppercase tracking-wider"><i class="fa-solid fa-compass mr-1"></i>South China Sea & Straits of Malacca</span>
              <span>Click a pin to inspect</span>
            </div>
            <svg viewBox="0 0 100 90" class="w-full h-[340px] sm:h-[420px] rounded-2xl bg-[#162b46] border border-[#457C9A]/40">
              <line x1="0" y1="30" x2="100" y2="30" stroke="#457C9A" stroke-opacity="0.2" stroke-dasharray="1,1" />
              <line x1="0" y1="60" x2="100" y2="60" stroke="#457C9A" stroke-opacity="0.2" stroke-dasharray="1,1" />
              <line x1="50" y1="0" x2="50" y2="90" stroke="#457C9A" stroke-opacity="0.2" stroke-dasharray="1,1" />

              <path d="M18,16 L29,18 L36,27 L40,42 L39,60 L35,73 L28,70 L23,56 L21,40 L19,26 Z"
                    fill="#457C9A" fill-opacity="0.55" stroke="#A7DBD7" stroke-width="0.6" />
              <text x="27" y="49" fill="#F2FAEE" fill-opacity="0.45" font-size="2.6" font-weight="bold" text-anchor="middle">PENINSULAR</text>
              <text x="27" y="52" fill="#F2FAEE" fill-opacity="0.45" font-size="2.6" font-weight="bold" text-anchor="middle">MALAYSIA</text>

              <path d="M55,75 L63,72 L73,63 L79,48 L86,33 L93,38 L94,47 L85,51 L78,66 L66,78 L57,79 Z"
                    fill="#457C9A" fill-opacity="0.55" stroke="#A7DBD7" stroke-width="0.6" />
              <text x="76" y="61" fill="#F2FAEE" fill-opacity="0.45" font-size="2.6" font-weight="bold" text-anchor="middle">SABAH & SARAWAK</text>
              <text x="76" y="64" fill="#F2FAEE" fill-opacity="0.45" font-size="2.4" text-anchor="middle">(BORNEO)</text>

              ${MAP_PINS.map(pin => {
                const isSel = pin.id === activePin.id;
                return `
                  <g class="cursor-pointer" onclick="state.selectedMapPinId='${pin.id}'; renderCurrentPage();">
                    ${isSel ? `<circle cx="${pin.x}" cy="${pin.y}" r="3.6" fill="#880D1E" class="pin-pulse" />` : ''}
                    <circle cx="${pin.x}" cy="${pin.y}" r="${isSel ? '2.4' : '1.7'}"
                      fill="${isSel ? '#880D1E' : '#F2FAEE'}" stroke="${isSel ? '#F2FAEE' : '#1C3657'}" stroke-width="0.5" />
                    <text x="${pin.x}" y="${pin.y - 2.8}" fill="${isSel ? '#A7DBD7' : '#F2FAEE'}" font-size="${isSel ? '2.8' : '2.2'}"
                      font-weight="${isSel ? 'bold' : 'normal'}" text-anchor="middle">${pin.name}</text>
                  </g>
                `;
              }).join('')}
            </svg>
          </div>

          <div class="lg:col-span-4 bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-lg flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-[#880D1E] text-[#F2FAEE] text-xs font-bold">${activePin.region}</span>
                <span class="text-xs font-bold text-[#457C9A]">${activePin.state}</span>
              </div>
              <h2 class="text-2xl font-bold text-[#1C3657]">${activePin.name}</h2>
              <div class="p-4 rounded-2xl bg-[#F2FAEE] border border-[#A7DBD7]">
                <div class="text-xs font-bold uppercase text-[#457C9A]">Signature Highlight</div>
                <p class="text-sm font-bold text-[#1C3657] mt-1">${activePin.highlight}</p>
              </div>
              <div class="p-4 rounded-2xl bg-[#A7DBD7]/25 border border-[#A7DBD7]">
                <div class="text-xs font-bold uppercase text-[#1C3657]">Insider Traveler Tip</div>
                <p class="text-sm text-[#1C3657]/85 mt-1">${activePin.tip}</p>
              </div>
            </div>

            <div class="space-y-2 pt-3 border-t border-[#A7DBD7]/50">
              <button onclick="quickAddSchedule('${activePin.name.replace(/'/g, "\\'")}', '${activePin.highlight.replace(/'/g, "\\'")}')"
                class="w-full py-3 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] text-xs font-bold transition shadow">
                + Add ${activePin.name} to My Schedule
              </button>
              <button onclick="navigateTo('explore', 'popular')"
                class="w-full py-2.5 rounded-xl bg-[#457C9A]/15 hover:bg-[#457C9A]/25 text-[#1C3657] text-xs font-bold transition">
                Browse Regional Attractions
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const weatherProfiles = {
    west: {
      title: 'Peninsular West Coast (KL, Penang, Langkawi, Melaka)',
      temp: '27°C – 33°C (Highlands: 15°C – 22°C)',
      bestMonths: 'December – March & May – August',
      monsoonNote: 'Brief afternoon tropical showers in Apr & Oct–Nov; sheltered from heavy East Coast swells.',
      advice: 'Breathable cotton/linen, UV sunglasses, compact umbrella, and modest shoulder/knee cover for mosques and temples.'
    },
    east: {
      title: 'Peninsular East Coast Islands (Redang, Perhentian, Tioman)',
      temp: '26°C – 32°C',
      bestMonths: 'March – October (Peak Crystal Visibility)',
      monsoonNote: 'Northeast Monsoon (Nov – Feb) brings rough seas; most island resorts close seasonally.',
      advice: 'Reef-safe sunscreen, rash guard, dry bag for boat transfers, and light sandals.'
    },
    borneo: {
      title: 'Sabah & Sarawak (Kota Kinabalu, Kinabalu, Kuching, Mulu)',
      temp: '25°C – 32°C (Kinabalu Summit: 2°C – 10°C)',
      bestMonths: 'March – September',
      monsoonNote: 'Equatorial rainforest climate with lush afternoon showers; drier sunny mornings ideal for wildlife & diving.',
      advice: 'Quick-dry trekking wear, leech socks for jungle trails, rain shell, and thermal fleece if climbing Kinabalu.'
    }
  };
  const wp = weatherProfiles[state.weatherRegion];
  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Trip Planner • Subpage 3.4</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Malaysia Climate & Monsoon Guide</h1>
          <p class="text-sm text-[#457C9A] mt-1">Malaysia enjoys year-round tropical warmth, with distinct coastal monsoon windows.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="state.weatherRegion='west'; renderCurrentPage();" class="px-4 py-2 rounded-xl text-xs font-bold ${state.weatherRegion==='west' ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-white border border-[#A7DBD7] text-[#1C3657]'}">West Coast</button>
          <button onclick="state.weatherRegion='east'; renderCurrentPage();" class="px-4 py-2 rounded-xl text-xs font-bold ${state.weatherRegion==='east' ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-white border border-[#A7DBD7] text-[#1C3657]'}">East Coast Islands</button>
          <button onclick="state.weatherRegion='borneo'; renderCurrentPage();" class="px-4 py-2 rounded-xl text-xs font-bold ${state.weatherRegion==='borneo' ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-white border border-[#A7DBD7] text-[#1C3657]'}">Sabah & Sarawak</button>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#A7DBD7] shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 space-y-4">
          <span class="px-3 py-1 rounded-full bg-[#1C3657] text-[#A7DBD7] text-xs font-bold">Regional Forecast Profile</span>
          <h2 class="text-2xl font-bold text-[#1C3657]">${wp.title}</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div class="p-4 rounded-2xl bg-[#F2FAEE] border border-[#A7DBD7]">
              <div class="text-xs font-bold text-[#457C9A] uppercase">Average Temperature</div>
              <div class="text-lg font-extrabold text-[#1C3657] mt-1">${wp.temp}</div>
            </div>
            <div class="p-4 rounded-2xl bg-[#F2FAEE] border border-[#A7DBD7]">
              <div class="text-xs font-bold text-[#457C9A] uppercase">Optimal Travel Window</div>
              <div class="text-lg font-extrabold text-[#880D1E] mt-1">${wp.bestMonths}</div>
            </div>
          </div>
          <div class="p-4 rounded-2xl bg-[#A7DBD7]/30 border border-[#A7DBD7]">
            <div class="text-xs font-bold text-[#1C3657] uppercase">Monsoon & Seasonal Pattern</div>
            <p class="text-sm text-[#1C3657]/85 mt-1">${wp.monsoonNote}</p>
          </div>
        </div>

        <div class="lg:col-span-5 bg-[#1C3657] text-[#F2FAEE] rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <h3 class="text-lg font-bold text-[#A7DBD7]"><i class="fa-solid fa-suitcase-rolling mr-2"></i>Smart Packing Checklist</h3>
            <p class="text-sm text-[#F2FAEE]/90 mt-3 leading-relaxed">${wp.advice}</p>
          </div>
          <div class="grid grid-cols-4 gap-2 text-center pt-4 border-t border-[#457C9A]/40">
            <div class="p-2 rounded-xl bg-[#457C9A]/30"><div class="text-xs font-bold">KL</div><div class="text-sm font-extrabold text-[#A7DBD7]">31°C</div></div>
            <div class="p-2 rounded-xl bg-[#457C9A]/30"><div class="text-xs font-bold">Penang</div><div class="text-sm font-extrabold text-[#A7DBD7]">30°C</div></div>
            <div class="p-2 rounded-xl bg-[#457C9A]/30"><div class="text-xs font-bold">KK</div><div class="text-sm font-extrabold text-[#A7DBD7]">29°C</div></div>
            <div class="p-2 rounded-xl bg-[#457C9A]/30"><div class="text-xs font-bold">Cameron</div><div class="text-sm font-extrabold text-[#A7DBD7]">18°C</div></div>
          </div>
        </div>
      </div>
    </div>
  `;
}


function renderCommunityPage() {
  const sub = state.activeSub;

  if (sub === 'reviews') {
    const filteredReviews = state.reviews.filter(r => state.reviewRegionFilter === 'All' || r.region === state.reviewRegionFilter);
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Community • Subpage 4.1</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Verified Traveler Reviews</h1>
            <p class="text-sm text-[#457C9A] mt-1">Read real stories from visitors across Malaysia or share your own cultural journey.</p>
          </div>
          <div class="flex gap-2">
            ${['All', 'Peninsular West', 'Borneo'].map(reg => `
              <button onclick="state.reviewRegionFilter='${reg}'; renderCurrentPage();"
                class="px-3.5 py-2 rounded-xl text-xs font-bold ${state.reviewRegionFilter === reg ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-white border border-[#A7DBD7] text-[#1C3657]'}">
                ${reg}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 space-y-4">
            ${filteredReviews.map(rev => `
              <div class="bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-sm space-y-3">
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="font-bold text-[#1C3657]">${rev.author} <span class="text-xs font-normal text-[#457C9A]">• ${rev.country}</span></h4>
                    <span class="text-xs font-bold text-[#880D1E]">${rev.destination} (${rev.region})</span>
                  </div>
                  <div class="text-right">
                    <div class="text-xs text-[#880D1E]">${'★'.repeat(rev.rating)}</div>
                    <span class="text-[11px] text-[#457C9A]">${rev.date}</span>
                  </div>
                </div>
                <p class="text-sm text-[#1C3657]/85 leading-relaxed">"${rev.text}"</p>
              </div>
            `).join('')}
          </div>

          <form onsubmit="handleReviewSubmit(event)" class="lg:col-span-5 bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md space-y-4 h-fit">
            <h3 class="text-xl font-bold text-[#1C3657]">Share Your Malaysia Review</h3>
            <div>
              <label class="block text-xs font-bold text-[#1C3657] mb-1">Destination Visited</label>
              <input id="rev-dest" type="text" placeholder="e.g., Langkawi or Kuching" required class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#1C3657] mb-1">Region</label>
                <select id="rev-region" class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold">
                  <option>Peninsular West</option>
                  <option>Borneo</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-[#1C3657] mb-1">Rating</label>
                <select id="rev-rating" class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold">
                  <option value="5">5 Stars — Unforgettable</option>
                  <option value="4">4 Stars — Great</option>
                  <option value="3">3 Stars — Good</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-[#1C3657] mb-1">Your Review</label>
              <textarea id="rev-text" rows="3" placeholder="Tell fellow travelers what you loved..." required class="w-full p-2.5 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm"></textarea>
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] font-bold text-sm transition">
              Post Review
            </button>
          </form>
        </div>
      </div>
    `;
  }

  if (sub === 'photos') {
    const cats = ['All', 'Architecture', 'Nature', 'Heritage', 'Islands'];
    const photos = TRAVEL_PHOTOS.filter(p => state.photoCategory === 'All' || p.category === state.photoCategory);
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Community • Subpage 4.2</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Community Travel Photo Gallery</h1>
            <p class="text-sm text-[#457C9A] mt-1">Click any photograph to open full-screen lightbox view.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${cats.map(c => `
              <button onclick="state.photoCategory='${c}'; renderCurrentPage();"
                class="px-3.5 py-2 rounded-xl text-xs font-bold ${state.photoCategory === c ? 'bg-[#880D1E] text-[#F2FAEE]' : 'bg-white border border-[#A7DBD7] text-[#1C3657]'}">
                ${c}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${photos.map(photo => `
            <div onclick="openLightbox('${photo.id}')" class="cursor-pointer group bg-white rounded-3xl overflow-hidden border-2 border-[#A7DBD7] shadow-md hover:shadow-xl transition">
              <div class="relative h-60 bg-[#1C3657] overflow-hidden">
                <img src="${photo.url}" onerror="this.src='https://placehold.co/800x600/1C3657/F2FAEE?text=${encodeURIComponent(photo.title)}'" alt="${photo.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1C3657]/85 text-[#A7DBD7] text-xs font-bold">${photo.category}</span>
              </div>
              <div class="p-4 flex items-center justify-between">
                <div>
                  <h3 class="font-bold text-[#1C3657]">${photo.title}</h3>
                  <p class="text-xs text-[#457C9A]">${photo.location} • ${photo.author}</p>
                </div>
                <span class="w-8 h-8 rounded-full bg-[#F2FAEE] border border-[#A7DBD7] flex items-center justify-center text-[#1C3657]">
                  <i class="fa-solid fa-expand text-xs"></i>
                </span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sub === 'tips') {
    const tips = [
      { icon: 'fa-mosque', title: 'Cultural & Mosque Etiquette', body: 'Remove shoes before entering mosques, temples, and private Malaysian homes. Use your right hand when giving or receiving gifts and food, and point with your thumb rather than your index finger.' },
      { icon: 'fa-credit-card', title: 'Currency (MYR) & Touch ’n Go eWallet', body: 'The Malaysian Ringgit (MYR) is used nationwide. Cash is king at night markets (pasar malam), while DuitNow QR and Touch ’n Go eWallet are accepted almost everywhere.' },
      { icon: 'fa-train-subway', title: 'Seamless Transport & Grab', body: 'Download the Grab app for affordable ride-hailing and food delivery. In Kuala Lumpur, the MRT, LRT, and KLIA Ekspres connect major landmarks swiftly.' },
      { icon: 'fa-utensils', title: 'Halal & Multicultural Dining', body: 'Malaysia is a global benchmark for Halal gastronomy. Look for official JAKIM Halal certification, and explore vibrant vegetarian Indian banana-leaf restaurants and Chinese kopitiams.' },
      { icon: 'fa-plug', title: 'Plugs, SIM Cards & Tipping', body: 'Malaysia uses Type G (British 3-pin, 240V) sockets. Pick up a tourist 5G eSIM/SIM at KLIA on arrival. Tipping is not mandatory as a 10% service charge is usually included.' }
    ];
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Community • Subpage 4.3</span>
          <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Essential Malaysia Travel Tips</h1>
          <p class="text-sm text-[#457C9A] mt-1">Practical local wisdom for respectful, smooth, and rewarding travel across Malaysia.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${tips.map(t => `
            <div class="bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-sm space-y-3">
              <div class="w-12 h-12 rounded-2xl bg-[#1C3657] text-[#A7DBD7] flex items-center justify-center text-lg">
                <i class="fa-solid ${t.icon}"></i>
              </div>
              <h3 class="text-xl font-bold text-[#1C3657]">${t.title}</h3>
              <p class="text-sm text-[#1C3657]/85 leading-relaxed">${t.body}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">Community • Subpage 4.4</span>
        <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Traveler-Recommended Hidden Gems</h1>
        <p class="text-sm text-[#457C9A] mt-1">Upvote off-the-beaten-path Malaysian towns, islands, and cafes recommended by our community.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${state.recommendations.map(rec => `
          <div class="bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md flex flex-col justify-between space-y-4">
            <div>
              <div class="flex items-center justify-between">
                <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/50 text-[#1C3657] text-xs font-bold">${rec.tag} • ${rec.state}</span>
                <span class="text-xs text-[#457C9A]">Shared by <strong>${rec.submittedBy}</strong></span>
              </div>
              <h3 class="text-xl font-bold text-[#1C3657] mt-3">${rec.title}</h3>
              <p class="text-sm text-[#1C3657]/85 mt-2 leading-relaxed">${rec.desc}</p>
            </div>
            <div class="pt-3 border-t border-[#A7DBD7]/50 flex items-center justify-between">
              <button onclick="upvoteRecommendation('${rec.id}')"
                class="px-4 py-2 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] text-xs font-bold transition flex items-center gap-2">
                <i class="fa-solid fa-thumbs-up"></i>
                <span>Helpful (${rec.votes})</span>
              </button>
              <button onclick="quickAddSchedule('${rec.state}', '${rec.title.replace(/'/g, "\\'")}')"
                class="px-3.5 py-2 rounded-xl bg-[#F2FAEE] border border-[#457C9A] text-[#1C3657] text-xs font-bold hover:bg-[#A7DBD7]/30 transition">
                + Add to Schedule
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}


function renderAccountPage() {
  const sub = state.activeSub;

  if (sub === 'auth') {
    return `
      <div class="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#A7DBD7] shadow-xl space-y-6">
          <div class="text-center">
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">User Account • Subpage 5.1</span>
            <h1 class="text-3xl font-bold text-[#1C3657] mt-2">${state.authMode === 'login' ? 'Welcome Back to Budayaku' : 'Create Your Budayaku Account'}</h1>
            <p class="text-sm text-[#457C9A] mt-1">Sync your Malaysian cultural bookings, itineraries, and saved wishlists.</p>
          </div>

          <div class="grid grid-cols-2 p-1 rounded-2xl bg-[#F2FAEE] border border-[#A7DBD7]">
            <button onclick="state.authMode='login'; renderCurrentPage();" class="py-2 rounded-xl text-xs font-bold transition ${state.authMode==='login' ? 'bg-[#1C3657] text-[#F2FAEE]' : 'text-[#1C3657]'}">Log In</button>
            <button onclick="state.authMode='signup'; renderCurrentPage();" class="py-2 rounded-xl text-xs font-bold transition ${state.authMode==='signup' ? 'bg-[#1C3657] text-[#F2FAEE]' : 'text-[#1C3657]'}">Sign Up</button>
          </div>

          <form onsubmit="handleAuthSubmit(event)" class="space-y-4">
            ${state.authMode === 'signup' ? `
              <div>
                <label class="block text-xs font-bold text-[#1C3657] mb-1">Full Name</label>
                <input id="auth-name" type="text" value="Aisyah Zulkifli" required class="w-full p-3 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold" />
              </div>
            ` : ''}
            <div>
              <label class="block text-xs font-bold text-[#1C3657] mb-1">Email Address</label>
              <input id="auth-email" type="email" value="${state.user.email}" required class="w-full p-3 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#1C3657] mb-1">Password</label>
              <input type="password" value="••••••••••••" required class="w-full p-3 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold" />
            </div>
            <button type="submit" class="w-full py-3.5 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] font-bold text-sm transition shadow-md">
              ${state.authMode === 'login' ? 'Log In to Dashboard' : 'Create Traveler Profile'}
            </button>
          </form>
        </div>
      </div>
    `;
  }

  if (sub === 'bookings') {
    return `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">User Account • Subpage 5.2</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">My Cultural Bookings</h1>
            <p class="text-sm text-[#457C9A] mt-1">Manage your confirmed Malaysian workshops, host encounters, and guided tours.</p>
          </div>
          <button onclick="navigateTo('experience', 'booking')" class="px-4 py-2.5 rounded-xl bg-[#880D1E] text-[#F2FAEE] text-xs font-bold">
            + Book New Experience
          </button>
        </div>

        ${state.bookings.length === 0 ? `
          <div class="bg-white rounded-3xl p-10 text-center border-2 border-[#A7DBD7]">
            <p class="font-bold text-[#1C3657]">No bookings yet.</p>
            <button onclick="navigateTo('experience', 'details')" class="mt-3 px-4 py-2 rounded-xl bg-[#457C9A] text-[#F2FAEE] text-xs font-bold">Explore Workshops</button>
          </div>
        ` : `
          <div class="space-y-4">
            ${state.bookings.map(bk => `
              <div class="bg-white rounded-3xl p-6 border-2 border-[#A7DBD7] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="space-y-1.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-lg bg-[#1C3657] text-[#A7DBD7] text-xs font-bold">${bk.id}</span>
                    <span class="px-2.5 py-0.5 rounded-full bg-[#A7DBD7]/50 text-[#1C3657] text-xs font-bold">${bk.status}</span>
                    <span class="text-xs text-[#457C9A]"><i class="fa-regular fa-calendar mr-1"></i>${bk.date} • ${bk.guests} Guest(s)</span>
                  </div>
                  <h3 class="text-xl font-bold text-[#1C3657]">${bk.title}</h3>
                  <p class="text-xs text-[#457C9A]">Host: <strong>${bk.host}</strong> • ${bk.location} • Add-on: ${bk.addon}</p>
                </div>
                <div class="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-[#A7DBD7]/50">
                  <div class="text-right">
                    <span class="text-[11px] text-[#457C9A] block">Paid Total</span>
                    <span class="text-lg font-extrabold text-[#880D1E]">${formatPrice(bk.totalMYR)}</span>
                  </div>
                  <button onclick="cancelBooking('${bk.id}')" class="px-3.5 py-2 rounded-xl border border-[#880D1E] text-[#880D1E] hover:bg-[#880D1E] hover:text-[#F2FAEE] text-xs font-bold transition">
                    Cancel
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  if (sub === 'myschedule') {
    return `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">User Account • Subpage 5.3</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">My Saved Malaysia Schedule</h1>
            <p class="text-sm text-[#457C9A] mt-1">Your personal day-by-day itinerary synced from Trip Planner.</p>
          </div>
          <button onclick="navigateTo('planner', 'schedule')" class="px-4 py-2.5 rounded-xl bg-[#457C9A] text-[#F2FAEE] text-xs font-bold">
            + Edit in Trip Planner
          </button>
        </div>

        <div class="space-y-3">
          ${state.schedule.map(item => `
            <div class="bg-white rounded-2xl p-5 border-2 border-[#A7DBD7] flex items-center justify-between gap-4 shadow-sm">
              <div class="flex items-center gap-4">
                <div class="px-3.5 py-2 rounded-xl bg-[#880D1E] text-[#F2FAEE] text-center">
                  <div class="text-xs font-extrabold">${item.day}</div>
                  <div class="text-[11px] text-[#A7DBD7]">${item.time}</div>
                </div>
                <div>
                  <span class="text-xs font-bold text-[#457C9A] uppercase">${item.city}</span>
                  <h3 class="text-lg font-bold text-[#1C3657]">${item.activity}</h3>
                  <p class="text-xs text-[#1C3657]/70">${item.notes || ''}</p>
                </div>
              </div>
              <button onclick="removeScheduleItem('${item.id}')" class="px-3 py-2 rounded-xl bg-[#F2FAEE] text-[#880D1E] text-xs font-bold hover:bg-[#880D1E] hover:text-[#F2FAEE] transition">
                Remove
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (sub === 'wishlist') {
    return `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">User Account • Subpage 5.4</span>
            <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Saved Wishlist (${state.wishlist.length})</h1>
            <p class="text-sm text-[#457C9A] mt-1">Destinations, historical landmarks, and local dishes you have saved.</p>
          </div>
          <button onclick="navigateTo('explore', 'popular')" class="px-4 py-2.5 rounded-xl bg-[#1C3657] text-[#F2FAEE] text-xs font-bold">
            Discover More →
          </button>
        </div>

        ${state.wishlist.length === 0 ? `
          <div class="bg-white rounded-3xl p-10 text-center border-2 border-[#A7DBD7]">
            <p class="font-bold text-[#1C3657]">Your wishlist is currently empty.</p>
            <button onclick="navigateTo('homepage', 'featured')" class="mt-3 px-4 py-2 rounded-xl bg-[#880D1E] text-[#F2FAEE] text-xs font-bold">Browse Featured Destinations</button>
          </div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            ${state.wishlist.map(item => `
              <div class="bg-white rounded-3xl p-5 border-2 border-[#A7DBD7] shadow-sm flex flex-col justify-between space-y-4">
                <div>
                  <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/45 text-[#1C3657] text-xs font-bold">${item.type}</span>
                  <h3 class="text-xl font-bold text-[#1C3657] mt-2">${item.title}</h3>
                  <p class="text-xs text-[#457C9A] mt-1"><i class="fa-solid fa-location-dot text-[#880D1E] mr-1"></i>${item.location}</p>
                </div>
                <div class="flex gap-2 pt-3 border-t border-[#A7DBD7]/50">
                  <button onclick="quickAddSchedule('${item.location.replace(/'/g, "\\'")}', '${item.title.replace(/'/g, "\\'")}')"
                    class="flex-1 py-2 rounded-xl bg-[#457C9A] text-[#F2FAEE] text-xs font-bold hover:bg-[#1C3657] transition">
                    + Add to Schedule
                  </button>
                  <button onclick="toggleWishlist('${item.id}', '${item.title.replace(/'/g, "\\'")}', '${item.type}', '${item.location.replace(/'/g, "\\'")}')"
                    class="px-3 py-2 rounded-xl border border-[#880D1E] text-[#880D1E] text-xs font-bold hover:bg-[#880D1E] hover:text-[#F2FAEE] transition">
                    Remove
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  return `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span class="px-3 py-1 rounded-full bg-[#A7DBD7]/60 text-[#1C3657] text-xs font-bold uppercase">User Account • Subpage 5.5</span>
        <h1 class="text-3xl sm:text-4xl font-bold text-[#1C3657] mt-2">Account Settings & Preferences</h1>
        <p class="text-sm text-[#457C9A] mt-1">Customize your Budayaku traveler profile, currency display, and seasonal monsoon alerts.</p>
      </div>

      <form onsubmit="handleSaveSettings(event)" class="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#A7DBD7] shadow-lg space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-[#1C3657] mb-1">Full Name</label>
            <input id="set-name" type="text" value="${state.user.name}" required class="w-full p-3 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold" />
          </div>
          <div>
            <label class="block text-xs font-bold text-[#1C3657] mb-1">Email Address</label>
            <input id="set-email" type="email" value="${state.user.email}" required class="w-full p-3 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold" />
          </div>
          <div>
            <label class="block text-xs font-bold text-[#1C3657] mb-1">Preferred Currency</label>
            <select id="set-currency" class="w-full p-3 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold">
              <option value="MYR" ${state.currency==='MYR' ? 'selected' : ''}>MYR (Malaysian Ringgit - RM)</option>
              <option value="USD" ${state.currency==='USD' ? 'selected' : ''}>USD (US Dollar - $)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-[#1C3657] mb-1">Travel Style Focus</label>
            <select id="set-style" class="w-full p-3 rounded-xl bg-[#F2FAEE] border border-[#A7DBD7] text-sm font-semibold">
              <option ${state.user.travelStyle==='Cultural & Culinary Explorer' ? 'selected' : ''}>Cultural & Culinary Explorer</option>
              <option ${state.user.travelStyle==='Borneo Eco & Rainforest Adventurer' ? 'selected' : ''}>Borneo Eco & Rainforest Adventurer</option>
              <option ${state.user.travelStyle==='Heritage & Slow Island Traveler' ? 'selected' : ''}>Heritage & Slow Island Traveler</option>
            </select>
          </div>
        </div>

        <div class="pt-4 border-t border-[#A7DBD7]/60 space-y-3">
          <h3 class="text-sm font-bold text-[#1C3657]">Notification Preferences</h3>
          <label class="flex items-center gap-3 text-sm text-[#1C3657] cursor-pointer">
            <input type="checkbox" ${state.user.notifications.bookingAlerts ? 'checked' : ''} onchange="state.user.notifications.bookingAlerts=this.checked" class="w-4 h-4 accent-[#880D1E]" />
            <span>Instant Workshop & Host Booking Confirmations</span>
          </label>
          <label class="flex items-center gap-3 text-sm text-[#1C3657] cursor-pointer">
            <input type="checkbox" ${state.user.notifications.monsoonTips ? 'checked' : ''} onchange="state.user.notifications.monsoonTips=this.checked" class="w-4 h-4 accent-[#880D1E]" />
            <span>East Coast & Borneo Seasonal Monsoon Advisories</span>
          </label>
        </div>

        <div class="flex justify-end">
          <button type="submit" class="px-6 py-3 rounded-xl bg-[#880D1E] hover:bg-[#a11226] text-[#F2FAEE] font-bold text-sm transition shadow">
            Save Profile Settings
          </button>
        </div>
      </form>
    </div>
  `;
}


function quickAddSchedule(city, activity) {
  const nextDayNum = (state.schedule.length % 5) + 1;
  state.schedule.push({
    id: 'sch-' + Date.now(),
    day: `Day ${nextDayNum}`,
    time: '10:00',
    city,
    activity,
    notes: 'Added from Budayaku quick-planner'
  });
  showToast(`Added "${activity}" to Day ${nextDayNum} Schedule!`, 'success');
}

function handleAddSchedule(e) {
  e.preventDefault();
  const day = document.getElementById('sch-day').value;
  const time = document.getElementById('sch-time').value;
  const city = document.getElementById('sch-city').value;
  const activity = document.getElementById('sch-activity').value;
  const notes = document.getElementById('sch-notes').value;
  state.schedule.push({
    id: 'sch-' + Date.now(),
    day, time, city, activity, notes
  });
  showToast(`Added "${activity}" to ${day}!`, 'success');
  renderCurrentPage();
}

function removeScheduleItem(id) {
  state.schedule = state.schedule.filter(s => s.id !== id);
  showToast('Schedule item removed', 'info');
  renderCurrentPage();
}

function handleReviewSubmit(e) {
  e.preventDefault();
  const dest = document.getElementById('rev-dest').value;
  const region = document.getElementById('rev-region').value;
  const rating = parseInt(document.getElementById('rev-rating').value, 10);
  const text = document.getElementById('rev-text').value;
  state.reviews.unshift({
    id: 'rev-' + Date.now(),
    author: state.user.name,
    country: 'Malaysia',
    destination: dest,
    region,
    rating,
    date: 'Dec 2026',
    text
  });
  showToast('Thank you! Your review is now live.', 'success');
  renderCurrentPage();
}

function upvoteRecommendation(id) {
  const rec = state.recommendations.find(r => r.id === id);
  if (rec) {
    rec.votes += 1;
    showToast(`Upvoted "${rec.title}"!`, 'crimson');
    renderCurrentPage();
  }
}

function cancelBooking(id) {
  state.bookings = state.bookings.filter(b => b.id !== id);
  showToast(`Booking ${id} cancelled.`, 'info');
  renderCurrentPage();
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById('auth-name');
  const emailInput = document.getElementById('auth-email');
  if (nameInput && nameInput.value.trim()) state.user.name = nameInput.value.trim();
  if (emailInput && emailInput.value.trim()) state.user.email = emailInput.value.trim();
  state.user.isLoggedIn = true;
  updateHeaderBadges();
  showToast(`Selamat Datang, ${state.user.name}!`, 'success');
  navigateTo('account', 'bookings');
}

function handleSaveSettings(e) {
  e.preventDefault();
  state.user.name = document.getElementById('set-name').value;
  state.user.email = document.getElementById('set-email').value;
  state.currency = document.getElementById('set-currency').value;
  state.user.travelStyle = document.getElementById('set-style').value;
  document.getElementById('nav-currency-label').textContent = state.currency;
  updateHeaderBadges();
  showToast('Account settings saved!', 'success');
  renderCurrentPage();
}


window.addEventListener('DOMContentLoaded', () => {
  updateHeaderBadges();
  renderNavigation();
  renderCurrentPage();
});