/**
 * GeoFood mock data – centered around San Jose State University (SJSU).
 * SJSU: 1 Washington Sq, San Jose, CA 95192
 */

export const SJSU_LOCATION = {
  lat: 37.335186,
  lng: -121.88089752,
  label: 'San Jose State University',
  zipCode: '95192',
}

export const SERVICE_MODES = {
  DINE_IN: 'dine-in',
  PICKUP: 'pickup',
  DELIVERY: 'delivery',
}

/** ~50 ZIP codes near SJSU (San Jose + surrounding cities) */
export const NEARBY_ZIP_CODES = [
  { zipCode: '95192', city: 'San Jose', area: 'SJSU / Campus', distanceFromSJSU: 0 },
  { zipCode: '95112', city: 'San Jose', area: 'Downtown / East Santa Clara', distanceFromSJSU: 0.3 },
  { zipCode: '95113', city: 'San Jose', area: 'Downtown', distanceFromSJSU: 0.4 },
  { zipCode: '95110', city: 'San Jose', area: 'Alviso / North', distanceFromSJSU: 5.2 },
  { zipCode: '95111', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 3.1 },
  { zipCode: '95116', city: 'San Jose', area: 'Alum Rock', distanceFromSJSU: 4.0 },
  { zipCode: '95117', city: 'San Jose', area: 'West San Jose', distanceFromSJSU: 2.8 },
  { zipCode: '95118', city: 'San Jose', area: 'Blossom Valley', distanceFromSJSU: 4.5 },
  { zipCode: '95119', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 5.0 },
  { zipCode: '95120', city: 'San Jose', area: 'Evergreen', distanceFromSJSU: 6.2 },
  { zipCode: '95121', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 3.8 },
  { zipCode: '95122', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 3.5 },
  { zipCode: '95123', city: 'San Jose', area: 'South San Jose / Blossom Hill', distanceFromSJSU: 5.5 },
  { zipCode: '95124', city: 'San Jose', area: 'Willow Glen', distanceFromSJSU: 2.2 },
  { zipCode: '95125', city: 'San Jose', area: 'Rose Garden', distanceFromSJSU: 1.8 },
  { zipCode: '95126', city: 'San Jose', area: 'Midtown', distanceFromSJSU: 1.5 },
  { zipCode: '95127', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 4.2 },
  { zipCode: '95128', city: 'San Jose', area: 'West Valley', distanceFromSJSU: 3.0 },
  { zipCode: '95129', city: 'San Jose', area: 'West San Jose', distanceFromSJSU: 4.8 },
  { zipCode: '95130', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 5.5 },
  { zipCode: '95131', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 5.0 },
  { zipCode: '95132', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 6.0 },
  { zipCode: '95133', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 4.5 },
  { zipCode: '95134', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 6.5 },
  { zipCode: '95135', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 7.0 },
  { zipCode: '95136', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 5.8 },
  { zipCode: '95138', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 6.2 },
  { zipCode: '95139', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 6.5 },
  { zipCode: '95140', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 7.2 },
  { zipCode: '95148', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 6.8 },
  { zipCode: '95150', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 5.2 },
  { zipCode: '95151', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 5.8 },
  { zipCode: '95152', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 6.2 },
  { zipCode: '95153', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 6.5 },
  { zipCode: '95154', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 7.0 },
  { zipCode: '95155', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 7.2 },
  { zipCode: '95156', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 7.5 },
  { zipCode: '95157', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 5.5 },
  { zipCode: '95158', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 5.8 },
  { zipCode: '95159', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 6.0 },
  { zipCode: '95160', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 6.2 },
  { zipCode: '95161', city: 'San Jose', area: 'East San Jose', distanceFromSJSU: 6.5 },
  { zipCode: '95164', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 7.5 },
  { zipCode: '95170', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 8.0 },
  { zipCode: '95172', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 8.2 },
  { zipCode: '95173', city: 'San Jose', area: 'North San Jose', distanceFromSJSU: 8.5 },
  { zipCode: '95190', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 8.0 },
  { zipCode: '95191', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 8.5 },
  { zipCode: '95193', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 8.8 },
  { zipCode: '95194', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 9.0 },
  { zipCode: '95196', city: 'San Jose', area: 'South San Jose', distanceFromSJSU: 9.2 },
  { zipCode: '95008', city: 'Campbell', area: 'Downtown Campbell', distanceFromSJSU: 4.0 },
  { zipCode: '95014', city: 'Cupertino', area: 'Cupertino', distanceFromSJSU: 10.0 },
  { zipCode: '95035', city: 'Milpitas', area: 'Milpitas', distanceFromSJSU: 9.0 },
  { zipCode: '95050', city: 'Santa Clara', area: 'Santa Clara', distanceFromSJSU: 3.5 },
  { zipCode: '95051', city: 'Santa Clara', area: 'Santa Clara', distanceFromSJSU: 4.0 },
  { zipCode: '95054', city: 'Santa Clara', area: 'Santa Clara / Airport', distanceFromSJSU: 4.5 },
  { zipCode: '94085', city: 'Sunnyvale', area: 'Sunnyvale', distanceFromSJSU: 8.0 },
  { zipCode: '94086', city: 'Sunnyvale', area: 'Sunnyvale', distanceFromSJSU: 8.5 },
  { zipCode: '94087', city: 'Sunnyvale', area: 'Sunnyvale', distanceFromSJSU: 9.0 },
  { zipCode: '95030', city: 'Los Gatos', area: 'Los Gatos', distanceFromSJSU: 9.5 },
  { zipCode: '95032', city: 'Los Gatos', area: 'Los Gatos', distanceFromSJSU: 10.0 },
]

/** Get cheapest menu item from a restaurant (with menu). */
export function getCheapestFromMenu(restaurant) {
  if (!restaurant.menu || !restaurant.menu.length) {
    return {
      cheapestItemLabel: restaurant.cheapestItemLabel || 'N/A',
      cheapestPrice: restaurant.cheapestPrice ?? 0,
    }
  }
  let minPrice = Infinity
  let minItem = null
  for (const cat of restaurant.menu) {
    for (const item of cat.items || []) {
      if (item.price < minPrice) {
        minPrice = item.price
        minItem = item
      }
    }
  }
  return {
    cheapestItemLabel: minItem ? minItem.name : 'N/A',
    cheapestPrice: minPrice === Infinity ? 0 : minPrice,
  }
}

/** Restaurants with full menus – all near SJSU (San Jose & nearby cities). */
export const mockRestaurants = [
  {
    id: 'rest-1',
    name: 'Lucky Panda Noodles',
    city: 'San Jose',
    zipCode: '95112',
    cuisine: 'Chinese',
    address: '123 E San Fernando St, San Jose, CA 95112',
    distanceMiles: 0.4,
    rating: 4.4,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '11:00 AM – 10:00 PM',
    offers: [
      { id: 'off-1', title: 'Lunch Special', description: '15% off orders over $12 (Mon–Fri 11am–2pm)', minOrder: 12, discountPercent: 15 },
    ],
    menu: [
      {
        category: 'Appetizers',
        items: [
          { id: 'm1-1', name: 'Spring Roll (2 pc)', price: 4.5 },
          { id: 'm1-2', name: 'Wonton Soup', price: 5.99 },
          { id: 'm1-3', name: 'Hot & Sour Soup', price: 5.5 },
        ],
      },
      {
        category: 'Noodles & Rice',
        items: [
          { id: 'm1-4', name: 'Veg Chow Mein', price: 8.5 },
          { id: 'm1-5', name: 'Chicken Fried Rice', price: 9.25 },
          { id: 'm1-6', name: 'Beef Lo Mein', price: 11.99 },
          { id: 'm1-7', name: 'Shrimp Chow Mein', price: 12.5 },
        ],
      },
      {
        category: 'Drinks',
        items: [
          { id: 'm1-8', name: 'Jasmine Tea', price: 2.5 },
          { id: 'm1-9', name: 'Soda', price: 2.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-2',
    name: 'Golden Wok Express',
    city: 'San Jose',
    zipCode: '95116',
    cuisine: 'Chinese',
    address: '2450 Alum Rock Ave, San Jose, CA 95116',
    distanceMiles: 3.8,
    rating: 4.1,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.PICKUP, SERVICE_MODES.DELIVERY],
    openingHours: '10:30 AM – 9:30 PM',
    menu: [
      {
        category: 'Bowls',
        items: [
          { id: 'm2-1', name: 'Fried Rice Bowl', price: 9.25 },
          { id: 'm2-2', name: 'Kung Pao Chicken Bowl', price: 10.5 },
          { id: 'm2-3', name: 'Sweet & Sour Pork Bowl', price: 10.99 },
        ],
      },
      {
        category: 'Sides',
        items: [
          { id: 'm2-4', name: 'Egg Roll', price: 3.5 },
          { id: 'm2-5', name: 'Steamed Rice', price: 2.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-3',
    name: 'Sakura Sushi Bar',
    city: 'San Jose',
    zipCode: '95123',
    cuisine: 'Sushi',
    address: '5608 Cottle Rd, San Jose, CA 95123',
    distanceMiles: 5.2,
    rating: 4.6,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '12:00 PM – 11:00 PM',
    menu: [
      {
        category: 'Rolls',
        items: [
          { id: 'm3-1', name: 'California Roll (6 pc)', price: 11.5 },
          { id: 'm3-2', name: 'Spicy Tuna Roll (6 pc)', price: 13.5 },
          { id: 'm3-3', name: 'Dragon Roll', price: 15.99 },
          { id: 'm3-4', name: 'Salmon Avocado Roll (6 pc)', price: 12.99 },
        ],
      },
      {
        category: 'Nigiri',
        items: [
          { id: 'm3-5', name: 'Salmon Nigiri (2 pc)', price: 6.5 },
          { id: 'm3-6', name: 'Tuna Nigiri (2 pc)', price: 7.0 },
        ],
      },
      {
        category: 'Drinks',
        items: [
          { id: 'm3-7', name: 'Green Tea', price: 2.5 },
          { id: 'm3-8', name: 'Sapporo', price: 5.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-4',
    name: 'Downtown Dumpling House',
    city: 'San Jose',
    zipCode: '95113',
    cuisine: 'Chinese',
    address: '500 1st St, San Jose, CA 95113',
    distanceMiles: 0.6,
    rating: 4.8,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN],
    openingHours: '5:00 PM – 11:00 PM',
    menu: [
      {
        category: 'Dumplings',
        items: [
          { id: 'm4-1', name: 'Pork Dumpling Basket (8 pc)', price: 12.0 },
          { id: 'm4-2', name: 'Veggie Dumplings (8 pc)', price: 11.0 },
          { id: 'm4-3', name: 'Soup Dumplings (6 pc)', price: 14.5 },
        ],
      },
      {
        category: 'Soups',
        items: [
          { id: 'm4-4', name: 'Wonton Soup', price: 6.5 },
          { id: 'm4-5', name: 'Noodle Soup', price: 10.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-5',
    name: 'Spartan Pizza (Near SJSU)',
    city: 'San Jose',
    zipCode: '95192',
    cuisine: 'Pizza',
    address: '180 E San Fernando St, San Jose, CA 95112',
    distanceMiles: 0.2,
    rating: 4.2,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP, SERVICE_MODES.DELIVERY],
    openingHours: '11:00 AM – 12:00 AM',
    offers: [
      { id: 'off-5', title: 'Student Deal', description: '10% off with valid SJSU ID', discountPercent: 10 },
      { id: 'off-5b', title: 'Two Slices + Drink', description: 'Two slices and a soda for $8.99', fixedPrice: 8.99 },
    ],
    menu: [
      {
        category: 'Slices',
        items: [
          { id: 'm5-1', name: 'Slice of Margherita', price: 4.5 },
          { id: 'm5-2', name: 'Slice of Pepperoni', price: 5.0 },
          { id: 'm5-3', name: 'Slice of Cheese', price: 4.0 },
          { id: 'm5-4', name: 'Slice of Veggie', price: 5.5 },
        ],
      },
      {
        category: 'Whole Pizzas',
        items: [
          { id: 'm5-5', name: 'Medium Cheese (14")', price: 14.99 },
          { id: 'm5-6', name: 'Large Pepperoni (16")', price: 18.99 },
        ],
      },
      {
        category: 'Drinks',
        items: [
          { id: 'm5-7', name: 'Soda', price: 2.0 },
          { id: 'm5-8', name: 'Garlic Bread', price: 3.99 },
        ],
      },
    ],
  },
  {
    id: 'rest-6',
    name: 'Pho Saigon',
    city: 'San Jose',
    zipCode: '95112',
    cuisine: 'Vietnamese',
    address: '300 S 2nd St, San Jose, CA 95112',
    distanceMiles: 0.5,
    rating: 4.5,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '9:00 AM – 9:00 PM',
    menu: [
      {
        category: 'Pho',
        items: [
          { id: 'm6-1', name: 'Pho Tai (Beef)', price: 11.99 },
          { id: 'm6-2', name: 'Pho Ga (Chicken)', price: 10.99 },
          { id: 'm6-3', name: 'Pho Vegetarian', price: 9.5 },
        ],
      },
      {
        category: 'Banh Mi',
        items: [
          { id: 'm6-4', name: 'Banh Mi Thit', price: 7.5 },
          { id: 'm6-5', name: 'Banh Mi Veggie', price: 6.99 },
        ],
      },
      {
        category: 'Drinks',
        items: [
          { id: 'm6-6', name: 'Vietnamese Iced Coffee', price: 4.5 },
          { id: 'm6-7', name: 'Thai Tea', price: 4.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-7',
    name: 'Tacos El Compa',
    city: 'San Jose',
    zipCode: '95111',
    cuisine: 'Mexican',
    address: '1500 E Capitol Expy, San Jose, CA 95121',
    distanceMiles: 3.2,
    rating: 4.7,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '10:00 AM – 10:00 PM',
    offers: [
      { id: 'off-7', title: 'Taco Tuesday', description: '5 tacos for $12 (Tuesdays only)', fixedPrice: 12 },
    ],
    menu: [
      {
        category: 'Tacos',
        items: [
          { id: 'm7-1', name: 'Taco al Pastor', price: 3.5 },
          { id: 'm7-2', name: 'Taco de Carnitas', price: 3.75 },
          { id: 'm7-3', name: 'Taco de Pescado', price: 4.0 },
          { id: 'm7-4', name: 'Taco de Pollo', price: 3.25 },
        ],
      },
      {
        category: 'Plates',
        items: [
          { id: 'm7-5', name: 'Burrito', price: 9.99 },
          { id: 'm7-6', name: 'Quesadilla', price: 7.5 },
        ],
      },
    ],
  },
  {
    id: 'rest-8',
    name: 'Curry Up Now',
    city: 'San Jose',
    zipCode: '95126',
    cuisine: 'Indian',
    address: '1146 Lincoln Ave, San Jose, CA 95126',
    distanceMiles: 1.6,
    rating: 4.3,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP, SERVICE_MODES.DELIVERY],
    openingHours: '11:00 AM – 10:00 PM',
    menu: [
      {
        category: 'Street Food',
        items: [
          { id: 'm8-1', name: 'Tikka Masala Burrito', price: 11.99 },
          { id: 'm8-2', name: 'Samosas (3 pc)', price: 5.99 },
          { id: 'm8-3', name: 'Paneer Tikka', price: 10.5 },
        ],
      },
      {
        category: 'Bowls',
        items: [
          { id: 'm8-4', name: 'Chicken Curry Bowl', price: 12.5 },
          { id: 'm8-5', name: 'Veggie Bowl', price: 10.99 },
        ],
      },
    ],
  },
  {
    id: 'rest-9',
    name: 'Ramen Nagi',
    city: 'San Jose',
    zipCode: '95128',
    cuisine: 'Japanese',
    address: '5414 Prospect Rd, San Jose, CA 95129',
    distanceMiles: 4.5,
    rating: 4.6,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '11:30 AM – 2:30 PM, 5:00 PM – 9:30 PM',
    menu: [
      {
        category: 'Ramen',
        items: [
          { id: 'm9-1', name: 'Original King Ramen', price: 14.5 },
          { id: 'm9-2', name: 'Red King (Spicy)', price: 15.0 },
          { id: 'm9-3', name: 'Green King (Pesto)', price: 15.5 },
          { id: 'm9-4', name: 'Chashu Rice Bowl', price: 8.99 },
        ],
      },
      {
        category: 'Sides',
        items: [
          { id: 'm9-5', name: 'Gyoza (5 pc)', price: 6.5 },
          { id: 'm9-6', name: 'Edamame', price: 4.5 },
        ],
      },
    ],
  },
  {
    id: 'rest-10',
    name: 'Boba Guys San Jose',
    city: 'San Jose',
    zipCode: '95110',
    cuisine: 'Bubble Tea',
    address: '88 E San Fernando St, San Jose, CA 95113',
    distanceMiles: 0.3,
    rating: 4.4,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '11:00 AM – 9:00 PM',
    menu: [
      {
        category: 'Drinks',
        items: [
          { id: 'm10-1', name: 'Classic Milk Tea', price: 5.5 },
          { id: 'm10-2', name: 'Jasmine Green Tea', price: 5.0 },
          { id: 'm10-3', name: 'Strawberry Matcha', price: 6.5 },
          { id: 'm10-4', name: 'Thai Tea', price: 5.5 },
        ],
      },
      {
        category: 'Snacks',
        items: [
          { id: 'm10-5', name: 'Popcorn Chicken', price: 6.99 },
          { id: 'm10-6', name: 'Taro Fries', price: 4.5 },
        ],
      },
    ],
  },
  {
    id: 'rest-11',
    name: 'La Victoria Taqueria',
    city: 'San Jose',
    zipCode: '95112',
    cuisine: 'Mexican',
    address: '140 E San Carlos St, San Jose, CA 95112',
    distanceMiles: 0.35,
    rating: 4.5,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '10:00 AM – 2:00 AM',
    offers: [
      { id: 'off-11', title: 'Late Night', description: '20% off after 10 PM', discountPercent: 20 },
    ],
    menu: [
      {
        category: 'Tacos',
        items: [
          { id: 'm11-1', name: 'Super Taco', price: 4.25 },
          { id: 'm11-2', name: 'Carnitas Taco', price: 3.99 },
          { id: 'm11-3', name: 'Fish Taco', price: 4.5 },
        ],
      },
      {
        category: 'Burritos & More',
        items: [
          { id: 'm11-4', name: 'Orange Sauce Burrito', price: 10.5 },
          { id: 'm11-5', name: 'Quesadilla', price: 8.0 },
          { id: 'm11-6', name: 'Chips & Guac', price: 5.5 },
        ],
      },
    ],
  },
  {
    id: 'rest-12',
    name: 'Ike’s Love & Sandwiches',
    city: 'San Jose',
    zipCode: '95112',
    cuisine: 'Sandwiches',
    address: '200 S 1st St, San Jose, CA 95113',
    distanceMiles: 0.45,
    rating: 4.3,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP, SERVICE_MODES.DELIVERY],
    openingHours: '10:00 AM – 8:00 PM',
    menu: [
      {
        category: 'Sandwiches',
        items: [
          { id: 'm12-1', name: 'Matt Cain (Halal)', price: 12.99 },
          { id: 'm12-2', name: 'Menage a Trois', price: 11.5 },
          { id: 'm12-3', name: 'Vegan Ike', price: 10.99 },
          { id: 'm12-4', name: 'Half Sandwich', price: 7.5 },
        ],
      },
      {
        category: 'Sides',
        items: [
          { id: 'm12-5', name: 'Chips', price: 2.5 },
          { id: 'm12-6', name: 'Cookie', price: 2.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-13',
    name: 'Falafel Drive-In',
    city: 'San Jose',
    zipCode: '95126',
    cuisine: 'Mediterranean',
    address: '2301 Stevens Creek Blvd, San Jose, CA 95128',
    distanceMiles: 2.5,
    rating: 4.6,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '10:00 AM – 8:00 PM',
    menu: [
      {
        category: 'Plates',
        items: [
          { id: 'm13-1', name: 'Falafel Sandwich', price: 7.99 },
          { id: 'm13-2', name: 'Banana Milkshake', price: 5.5 },
          { id: 'm13-3', name: 'Combo Plate', price: 11.5 },
        ],
      },
    ],
  },
  {
    id: 'rest-14',
    name: 'Back-a-Yard',
    city: 'San Jose',
    zipCode: '95126',
    cuisine: 'Caribbean',
    address: '2087 W San Carlos St, San Jose, CA 95128',
    distanceMiles: 2.2,
    rating: 4.5,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '11:00 AM – 9:00 PM',
    menu: [
      {
        category: 'Jerk & Plates',
        items: [
          { id: 'm14-1', name: 'Jerk Chicken (1/4)', price: 10.99 },
          { id: 'm14-2', name: 'Jerk Pork', price: 12.5 },
          { id: 'm14-3', name: 'Oxtail Plate', price: 16.99 },
          { id: 'm14-4', name: 'Veggie Patty', price: 6.5 },
        ],
      },
    ],
  },
  {
    id: 'rest-15',
    name: 'The Garret',
    city: 'San Jose',
    zipCode: '95125',
    cuisine: 'American',
    address: '1245 Lincoln Ave, San Jose, CA 95125',
    distanceMiles: 1.4,
    rating: 4.2,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '11:00 AM – 10:00 PM',
    menu: [
      {
        category: 'Burgers & Sandwiches',
        items: [
          { id: 'm15-1', name: 'Classic Burger', price: 13.0 },
          { id: 'm15-2', name: 'Grilled Cheese', price: 8.5 },
          { id: 'm15-3', name: 'Caesar Salad', price: 10.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-16',
    name: 'Tofoo Com Chay',
    city: 'San Jose',
    zipCode: '95111',
    cuisine: 'Vietnamese',
    address: '388 E Santa Clara St, San Jose, CA 95112',
    distanceMiles: 0.5,
    rating: 4.4,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '9:00 AM – 7:00 PM',
    menu: [
      {
        category: 'Vegetarian',
        items: [
          { id: 'm16-1', name: 'Veggie Pho', price: 8.99 },
          { id: 'm16-2', name: 'Rice Plate (Veg)', price: 9.5 },
          { id: 'm16-3', name: 'Spring Rolls (4 pc)', price: 5.5 },
        ],
      },
    ],
  },
  {
    id: 'rest-17',
    name: 'Pizza My Heart',
    city: 'San Jose',
    zipCode: '95124',
    cuisine: 'Pizza',
    address: '1170 Lincoln Ave, San Jose, CA 95126',
    distanceMiles: 2.0,
    rating: 4.3,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP, SERVICE_MODES.DELIVERY],
    openingHours: '11:00 AM – 11:00 PM',
    menu: [
      {
        category: 'Slices & Pies',
        items: [
          { id: 'm17-1', name: 'Cheese Slice', price: 4.75 },
          { id: 'm17-2', name: 'Pepperoni Slice', price: 5.25 },
          { id: 'm17-3', name: 'Medium Cheese Pizza', price: 16.99 },
        ],
      },
    ],
  },
  {
    id: 'rest-18',
    name: 'Orenchi Ramen',
    city: 'Santa Clara',
    zipCode: '95050',
    cuisine: 'Japanese',
    address: '3540 Homestead Rd, Santa Clara, CA 95051',
    distanceMiles: 3.8,
    rating: 4.5,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '11:30 AM – 2:00 PM, 5:30 PM – 9:00 PM',
    menu: [
      {
        category: 'Ramen',
        items: [
          { id: 'm18-1', name: 'Orenchi Ramen', price: 14.0 },
          { id: 'm18-2', name: 'Spicy Miso', price: 14.5 },
          { id: 'm18-3', name: 'Chashu Don', price: 9.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-19',
    name: 'Dishdash',
    city: 'Sunnyvale',
    zipCode: '94085',
    cuisine: 'Middle Eastern',
    address: '190 S Murphy Ave, Sunnyvale, CA 94086',
    distanceMiles: 8.2,
    rating: 4.6,
    priceRange: '$$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '11:00 AM – 9:30 PM',
    menu: [
      {
        category: 'Mains',
        items: [
          { id: 'm19-1', name: 'Falafel Plate', price: 12.99 },
          { id: 'm19-2', name: 'Shawarma Wrap', price: 11.5 },
          { id: 'm19-3', name: 'Hummus & Pita', price: 7.0 },
        ],
      },
    ],
  },
  {
    id: 'rest-20',
    name: 'The Sandwich Spot',
    city: 'San Jose',
    zipCode: '95125',
    cuisine: 'Sandwiches',
    address: '3005 Silver Creek Rd, San Jose, CA 95121',
    distanceMiles: 4.0,
    rating: 4.2,
    priceRange: '$',
    serviceModes: [SERVICE_MODES.DINE_IN, SERVICE_MODES.PICKUP],
    openingHours: '10:00 AM – 6:00 PM',
    menu: [
      {
        category: 'Sandwiches',
        items: [
          { id: 'm20-1', name: 'Turkey Club', price: 9.99 },
          { id: 'm20-2', name: 'BLT', price: 8.5 },
          { id: 'm20-3', name: 'Veggie Wrap', price: 8.0 },
        ],
      },
    ],
  },
]

/**
 * Curated collections (Zomato-style). Each returns a list of restaurant IDs or a filter.
 * getRestaurants(repo, getCheapest) returns array of restaurants for this collection.
 */
export function getCollectionsWithRestaurants() {
  return [
    {
      id: 'cheap-eats',
      title: 'Cheap Eats Near SJSU',
      description: 'Best value within walking distance of campus',
      getRestaurants: (repo, getCheapestFn) =>
        repo
          .map((r) => ({ ...r, ...getCheapestFn(r) }))
          .filter((r) => r.cheapestPrice <= 8 && r.distanceMiles <= 1.5)
          .sort((a, b) => a.cheapestPrice - b.cheapestPrice),
    },
    {
      id: 'best-rated',
      title: 'Best Rated',
      description: 'Top-rated spots by diners',
      getRestaurants: (repo, getCheapestFn) =>
        repo
          .map((r) => ({ ...r, ...getCheapestFn(r) }))
          .filter((r) => r.rating >= 4.4)
          .sort((a, b) => b.rating - a.rating),
    },
    {
      id: 'quick-bite',
      title: 'Quick Bite',
      description: 'Under 1 mile from campus – grab and go',
      getRestaurants: (repo, getCheapestFn) =>
        repo
          .map((r) => ({ ...r, ...getCheapestFn(r) }))
          .filter((r) => r.distanceMiles <= 1)
          .sort((a, b) => a.distanceMiles - b.distanceMiles),
    },
    {
      id: 'date-night',
      title: 'Date Night',
      description: 'Higher-rated, sit-down spots',
      getRestaurants: (repo, getCheapestFn) =>
        repo
          .map((r) => ({ ...r, ...getCheapestFn(r) }))
          .filter((r) => r.rating >= 4.4 && r.serviceModes.includes(SERVICE_MODES.DINE_IN))
          .sort((a, b) => b.rating - a.rating),
    },
    {
      id: 'has-offers',
      title: 'Offers & Deals',
      description: 'Restaurants with active promotions',
      getRestaurants: (repo, getCheapestFn) =>
        repo
          .filter((r) => r.offers && r.offers.length > 0)
          .map((r) => ({ ...r, ...getCheapestFn(r) })),
    },
  ]
}

/** Normalize restaurant for search/display: ensure cheapestItemLabel and cheapestPrice. */
function withCheapest(restaurant) {
  const { cheapestItemLabel, cheapestPrice } = getCheapestFromMenu(restaurant)
  return {
    ...restaurant,
    cheapestItemLabel,
    cheapestPrice,
  }
}

export function simulateSearch({
  foodType,
  maxPrice,
  maxDistanceMiles,
  serviceMode,
  city,
  zipCode,
}) {
  if (!foodType || !maxPrice || !maxDistanceMiles) {
    return []
  }

  const normalizedFood = foodType.trim().toLowerCase()
  const normalizedCity = city ? city.trim().toLowerCase() : ''
  const normalizedZip = zipCode ? String(zipCode).trim() : ''

  let filtered = mockRestaurants.filter((r) => {
    const rWithCheapest = withCheapest(r)
    const matchesCity = !normalizedCity || r.city.toLowerCase() === normalizedCity
    const matchesZip = !normalizedZip || r.zipCode === normalizedZip
    const matchesFood =
      r.cuisine.toLowerCase().includes(normalizedFood) ||
      (r.menu && r.menu.some(
        (cat) =>
          cat.items &&
          cat.items.some(
            (item) => item.name && item.name.toLowerCase().includes(normalizedFood),
          ),
          ))
    const matchesPrice = rWithCheapest.cheapestPrice <= maxPrice
    const matchesDistance = r.distanceMiles <= maxDistanceMiles
    const matchesService = serviceMode ? r.serviceModes.includes(serviceMode) : true

    return (matchesCity || matchesZip) && matchesFood && matchesPrice && matchesDistance && matchesService
  })

  filtered = filtered.map(withCheapest).sort((a, b) => {
    if (a.cheapestPrice !== b.cheapestPrice) {
      return a.cheapestPrice - b.cheapestPrice
    }
    return a.distanceMiles - b.distanceMiles
  })

  return filtered
}
