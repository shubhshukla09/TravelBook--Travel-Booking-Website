// Mock data for travel packages
export const destinations = [
  'Paris', 'Tokyo', 'New York', 'London', 'Rome', 'Barcelona', 'Dubai', 'Singapore',
  'Sydney', 'Bangkok', 'Istanbul', 'Amsterdam', 'Berlin', 'Prague', 'Vienna',
  'Budapest', 'Lisbon', 'Madrid', 'Copenhagen', 'Stockholm', 'Helsinki', 'Oslo',
  'Reykjavik', 'Dublin', 'Edinburgh', 'Venice', 'Florence', 'Milan', 'Naples',
  'Athens', 'Santorini', 'Mykonos', 'Crete', 'Rhodes', 'Cairo', 'Marrakech',
  'Cape Town', 'Lagos', 'Nairobi', 'Mumbai', 'Delhi', 'Goa', 'Kerala', 'Rajasthan',
  'Bali', 'Jakarta', 'Kuala Lumpur', 'Manila', 'Hong Kong', 'Macau', 'Seoul',
  'Busan', 'Osaka', 'Kyoto', 'Hiroshima', 'Beijing', 'Shanghai', 'Xi\'an',
  'Guilin', 'Chengdu', 'Melbourne', 'Perth', 'Brisbane', 'Auckland', 'Wellington',
  'Christchurch', 'Vancouver', 'Toronto', 'Montreal', 'Quebec City', 'Los Angeles',
  'San Francisco', 'Las Vegas', 'Miami', 'Chicago', 'Boston', 'Washington DC',
  'Seattle', 'Portland', 'Denver', 'Phoenix', 'Austin', 'Nashville', 'New Orleans',
  'Havana', 'Mexico City', 'Cancun', 'Puerto Vallarta', 'Costa Rica', 'Panama City',
  'Lima', 'Cusco', 'Buenos Aires', 'Rio de Janeiro', 'São Paulo', 'Santiago',
  'Bogotá', 'Cartagena', 'Quito', 'La Paz', 'Montevideo', 'Asunción'
];

export const categories = [
  'Adventure', 'Beach', 'Cultural', 'Luxury', 'Budget', 'Family', 'Romantic',
  'Solo Travel', 'Group Tours', 'Wildlife', 'Historical', 'Food & Wine',
  'Photography', 'Wellness', 'Business', 'Festival', 'Winter Sports', 'Hiking'
];

export const activities = [
  'Sightseeing', 'Museum Visits', 'Food Tours', 'Shopping', 'Beach Activities',
  'Hiking', 'City Walking Tours', 'Photography', 'Cultural Shows', 'Nightlife',
  'Adventure Sports', 'Wildlife Safari', 'Boat Tours', 'Cooking Classes',
  'Spa & Wellness', 'Local Markets', 'Architecture Tours', 'Wine Tasting'
];

// Generate random date between now and next 2 years
const getRandomDate = () => {
  const start = new Date();
  const end = new Date(start.getTime() + (2 * 365 * 24 * 60 * 60 * 1000)); // 2 years from now
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

// Generate random price
const getRandomPrice = (min = 500, max = 5000) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generate random duration
const getRandomDuration = () => {
  return Math.floor(Math.random() * 14) + 3; // 3 to 16 days
};

// Generate random rating
const getRandomRating = () => {
  return (Math.random() * 2 + 3).toFixed(1); // 3.0 to 5.0
};

// Generate random reviews count
const getRandomReviews = () => {
  return Math.floor(Math.random() * 500) + 10; // 10 to 509 reviews
};

// Predefined working image URLs
const imageUrls = [
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop', // Travel
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', // Mountain
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop', // Beach
  'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=300&fit=crop', // Tropical
  'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=400&h=300&fit=crop', // City
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=300&fit=crop', // Lake
  'https://images.unsplash.com/photo-1455587734955-081b22074882?w=400&h=300&fit=crop', // Adventure
  'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop', // Desert
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop', // Forest
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop'  // Nature
];

// Generate travel packages
export const travelPackages = Array.from({ length: 120 }, (_, index) => {
  const destination = destinations[Math.floor(Math.random() * destinations.length)];
  const category = categories[Math.floor(Math.random() * categories.length)];
  const startDate = getRandomDate();
  const duration = getRandomDuration();
  const endDate = new Date(startDate.getTime() + (duration * 24 * 60 * 60 * 1000));
  
  // Select 3-6 random activities
  const packageActivities = Array.from({ length: Math.floor(Math.random() * 4) + 3 }, () => 
    activities[Math.floor(Math.random() * activities.length)]
  ).filter((activity, index, arr) => arr.indexOf(activity) === index);

  const basePrice = getRandomPrice();
  const discountedPrice = Math.random() > 0.7 ? Math.floor(basePrice * 0.8) : null;

  return {
    id: index + 1,
    title: `${duration}-Day ${destination} ${category} Tour`,
    destination,
    category,
    price: discountedPrice || basePrice,
    originalPrice: discountedPrice ? basePrice : null,
    duration,
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0],
    rating: parseFloat(getRandomRating()),
    reviewsCount: getRandomReviews(),
    description: `Experience the best of ${destination} with our carefully curated ${category.toLowerCase()} package. This ${duration}-day journey offers an unforgettable adventure through iconic landmarks, local culture, and authentic experiences.`,
    highlights: [
      `Explore ${destination}'s famous landmarks`,
      `Professional local guide included`,
      `${Math.floor(Math.random() * 3) + 3}-star accommodation`,
      `${Math.floor(Math.random() * 2) + 1} meals per day included`,
      'Airport transfers included'
    ],
    activities: packageActivities,
    accommodation: `${Math.floor(Math.random() * 2) + 3}-star hotel`,
    meals: `${Math.floor(Math.random() * 2) + 1} meals per day`,
    transportation: Math.random() > 0.5 ? 'Private vehicle' : 'Shared transport',
    maxGroupSize: Math.floor(Math.random() * 20) + 5, // 5 to 24 people
    minAge: Math.random() > 0.8 ? Math.floor(Math.random() * 12) + 6 : 0, // Sometimes age restrictions
    difficulty: ['Easy', 'Moderate', 'Challenging'][Math.floor(Math.random() * 3)],
    bestTimeToVisit: ['Spring', 'Summer', 'Fall', 'Winter', 'Year-round'][Math.floor(Math.random() * 5)],
    image: imageUrls[index % imageUrls.length],
    gallery: Array.from({ length: 4 }, (_, i) => 
      imageUrls[(index + i + 1) % imageUrls.length]
    ),
    tags: [
      category,
      destination.includes(' ') ? destination.split(' ')[0] : destination,
      packageActivities[0],
      duration >= 10 ? 'Extended Stay' : 'Short Break'
    ].filter(Boolean),
    availability: Math.random() > 0.1, // 90% of packages available
    spotsLeft: Math.floor(Math.random() * 15) + 1, // 1 to 15 spots left
    cancellationPolicy: 'Free cancellation up to 48 hours before departure',
    inclusions: [
      'Accommodation',
      'Professional guide',
      'Airport transfers',
      'Selected meals',
      'Entrance fees to attractions'
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal expenses',
      'Tips and gratuities',
      'Additional meals not specified'
    ]
  };
});

// Sort packages by popularity (rating * reviews)
travelPackages.sort((a, b) => (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount));

export default travelPackages;
