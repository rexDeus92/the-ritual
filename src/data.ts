/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CoffeeBlend, PopularPick, BrewingGuide, CafeLocation } from './types';

export const COFFEE_BLENDS: CoffeeBlend[] = [
  {
    id: 'blend-midnight-velvet',
    name: 'Midnight Velvet',
    tagline: 'Deep, structured, luxurious.',
    price: 19.50,
    description: 'Our flagship dark roast Sumatra Mandheling, cultivated at 1,500m. Roasted deeply to caramelize sugars and elicit a robust body without bitterness.',
    origin: 'Sumatra, Indonesia',
    elevation: '1,500m',
    roastLevel: 'Dark',
    roastPercentage: 85,
    notes: ['Dark Cocoa', 'Cedarwood', 'Black Cherry'],
    acidity: 'Low & Velvety',
    body: 'Syrupy & Heavy',
    strength: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0M0BV-pwtcboD0GoPIRxd-uk9p3iRUEkucOsmZwhr13MXGf9J0Y68LlWQvGTis24P8hpRnqpV6AJpLRLQdsx_15fVIQS6hrF8fiRfUUMDAXdsGn89bsLdQSuRHwRq8KhnTlteNfHQiGie1n4PBfc5vvTD2-rKYYuUBZWjEt4F1PSSiDOStWi29DZzTJnLE_Hjg7ggFHn6uMbTcUK9aCCclS14JUe6ickGVM-5kajRYeqVNATaKkda1r1n6ITN2YJ9NufuShVzG72G'
  },
  {
    id: 'blend-equator-mist',
    name: 'Equator Mist',
    tagline: 'Floral, delicate, ethereal.',
    price: 21.50,
    description: 'An exceptional heirloom variety from Sidamo, Ethiopia. Dried on raised African beds, capturing vibrant jasmines and complex tropical highlights.',
    origin: 'Sidamo, Ethiopia',
    elevation: '2,100m',
    roastLevel: 'Light',
    roastPercentage: 35,
    notes: ['Jasmine', 'Blueberry', 'Bergamot Tea'],
    acidity: 'High & Citrusy',
    body: 'Tea-like & Delicate',
    strength: 2,
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'blend-cacao-sol',
    name: 'Cacao Sol',
    tagline: 'Balanced, smooth, sweet.',
    price: 18.00,
    description: 'A classic, comforting single-origin from Huila, Colombia. Rich and versatile, perfect for everyday filtration or a sweet espresso shot.',
    origin: 'Huila, Colombia',
    elevation: '1,750m',
    roastLevel: 'Medium',
    roastPercentage: 55,
    notes: ['Milk Chocolate', 'Toasted Caramel', 'Marzipan'],
    acidity: 'Moderate & Crisp',
    body: 'Round & Silky',
    strength: 3,
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'blend-monsoon-malabar',
    name: 'Monsoon Malabar',
    tagline: 'Earthy, spicy, distinct.',
    price: 20.00,
    description: 'Specialty Indian coffee beans dry-processed and exposed to the rain-laden monsoon winds of southwestern India, creating an incredibly low-acidity profile.',
    origin: 'Karnataka, India',
    elevation: '1,100m',
    roastLevel: 'Medium',
    roastPercentage: 65,
    notes: ['Earthy Spice', 'Nutmeg', 'Malt & Tobacco'],
    acidity: 'Extremely Low',
    body: 'Very Heavy & Creamy',
    strength: 4,
    imageUrl: 'https://images.unsplash.com/photo-1580933187602-83d41113b2e5?q=80&w=600&auto=format&fit=crop'
  }
];

export const POPULAR_PICKS: PopularPick[] = [
  {
    id: 'pick-iced-latte',
    name: 'Iced Latte',
    price: 6.50,
    description: 'A smooth blend of cold-pressed espresso and silky milk over ice.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKgLsG5plOiDLRxdZiKcb5KS597UTQVva9gP1OriSGERZspYtRK8n5GXTpkO-2nzcKKCN19EmetBkVKRdiPSj197AFaei0i_ewVeNpHRKNn4B-Rhs6P-Eu51HrPM9Zo7jt7ofVcT066GfJV61NimBNJsAij14rjNlkAUWIIMawDV82nrBeQ6vWiNvSenFcPIjw8cnFGM7UDtsAUVm5HV9i0Sf4kjf6zGeBuexHix3IStPaJhYPCW8kv6BTw9-7Rlk_T6OAoHrl4BGF'
  },
  {
    id: 'pick-cappuccino',
    name: 'Cappuccino',
    price: 5.50,
    description: 'Double shot of espresso topped with a thick, velvety microfoam.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4k-hiII8Dv0ALjC8JmfzUciYxln5FiiQqN_6z3YsNTToW6W3Cv0NzfaOW6OJjmI3RGItqwXcoGe8z1u53oPJWk9nHJNL_RgsJOiHiaQjJKB6mMdhjt4VKFIW_XhD1tN9hqwF_pcqm9CEsH1poncnj8EViZJYr1JT2Fu5BjDEtxD01eghks7ao2sHgLynQTKfy5o8hX8epdHPRdxrQ3ulw70n4HXKbLiPQ2X_8NrSQQ-ilvzHj98_TauNYxJMPqtZG1tx3Auv0q9P3'
  },
  {
    id: 'pick-mocha',
    name: 'Mocha',
    price: 7.00,
    description: 'Single-origin dark chocolate melted into rich espresso and steamed milk.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnbjyL8vTbXKBA9UW_YIHyvkvzSZbzMotsntXcjFRzVquh_2AMgIjY-jDKmKqTZDSX2w28_zDp8ZivTHirYILuMb_TEkGj_osK1lUu7MxVwObAFtzLAYp3GAktAPRfXu8WMgpxDsmQzdYKmd2aXs1koYBQAYWiAVNlH-5zjJWSJ3Bbssxg_Gy-LmGJKGw87BbWJ09G9RPF-ze_spFvG6tCbEj7rkVynajzs-uzWUVSvWbQTa4CzhKSzNT9xvRd98dHD_BIdOENvSZL'
  },
  {
    id: 'pick-espresso',
    name: 'Espresso',
    price: 4.00,
    description: 'A pure, intense extraction of our signature dark roast beans.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfEndUVs-KSgD9XHt2vuyRdQuYqxVUX4Xc-_nXPKLrnUJABnemlpropnsDQ18bqLK-pbXL3WeSsKGLAUqnpXTdfLJzw7p07U5oO04V-a0dPXpcuhPg9oYZh-m-koWctlistflHgIOPDyzaLZL1QyWOn02bP3FukEZdNXNzuQEtX3b5hxhlmVaH6xvMJbzM86eudLYEucihXuEveCHRemYBL-JtlN_GLalogcHazQfTNyYrQZGpMaAMd_ZhAZJu2w2Qx6_ljiY2Q8HV'
  }
];

export const BREWING_GUIDES: BrewingGuide[] = [
  {
    id: 'guide-v60',
    name: 'Hario V60 Pour Over',
    duration: '3:00 mins',
    difficulty: 'Intermediate',
    ratio: '1:15 (15g coffee to 225g water)',
    grind: 'Medium-Coarse (like sea salt)',
    temp: '93°C',
    description: 'Promotes extreme clarity of flavor, highlighting bright acids and floral aromas of light to medium roast coffees.',
    steps: [
      {
        title: 'The Pre-wet / Bloom',
        duration: 45,
        instruction: 'Pour 45g of water evenly over the bed. Stir gently to ensure all grounds are saturated. Wait 45 seconds for gases to escape.'
      },
      {
        title: 'The First Main Pour',
        duration: 60,
        instruction: 'Pour in slow concentric circles starting from the center outward, avoiding the filter walls. Bring the weight up to 150g over 1 minute.'
      },
      {
        title: 'The Final Pour & Drawdown',
        duration: 75,
        instruction: 'Pour remaining water gently to hit 225g. Give the brewer a gentle swirl. Let the water naturally drain completely. Enjoy the pure ritual.'
      }
    ]
  },
  {
    id: 'guide-french-press',
    name: 'Immersive French Press',
    duration: '5:00 mins',
    difficulty: 'Beginner',
    ratio: '1:16 (20g coffee to 320g water)',
    grind: 'Coarse (like gravel)',
    temp: '95°C',
    description: 'Maximal extraction of oils and lipids, producing a heavy, velvety mouthfeel and robust caramel tones.',
    steps: [
      {
        title: 'The Saturation Pour',
        duration: 60,
        instruction: 'Pour all 320g of 95°C water vigorously to saturate all grounds. Stir 3 times with a bamboo spoon to combine.'
      },
      {
        title: 'The Steeping Phase',
        duration: 180,
        instruction: 'Place the plunger lid on top (do not push down). Allow the coffee to extract in hot immersion for 3 minutes. Breathe in the rich cocoa aromas.'
      },
      {
        title: 'The Gentle Press',
        duration: 60,
        instruction: 'Press the plunger down slowly with high control. If resistance is met, pause and continue. Pour out immediately to prevent over-extraction.'
      }
    ]
  },
  {
    id: 'guide-aeropress',
    name: 'Inverted Aeropress',
    duration: '2:15 mins',
    difficulty: 'Master',
    ratio: '1:12 (16g coffee to 192g water)',
    grind: 'Medium-Fine (like table salt)',
    temp: '88°C',
    description: 'A versatile method delivering full-bodied flavor with exceptionally low acidity, great for customized microlots.',
    steps: [
      {
        title: 'Inverted Setup & Bloom',
        duration: 30,
        instruction: 'With Aeropress inverted, add ground coffee and pour 50g of 88°C water. Stir 10 times to expand and wet the coffee grounds completely.'
      },
      {
        title: 'The Full Pour & Cap',
        duration: 60,
        instruction: 'Fill to the top (192g). Wet the paper filter inside the filter cap, screw it on firmly. Let steep for 1 minute.'
      },
      {
        title: 'Flip and Press',
        duration: 45,
        instruction: 'Carefully flip the Aeropress onto your robust mug. Press downward slowly and steadily, stopping right when you hear a soft "hiss" sound.'
      }
    ]
  }
];

export const CAFE_LOCATIONS: CafeLocation[] = [
  {
    id: 'loc-shibuya',
    name: 'Shibuya Temple Of Coffee',
    address: '1-23-4 Jinnan, Shibuya City, Tokyo, Japan',
    hours: '08:00 AM - 08:00 PM Daily',
    phone: '+81-3-4567-8901',
    signatureDrink: 'Kyoto-Style Ice Drip with Lavender Crema',
    vibe: 'A serene sanctuary of black cedar, volcanic stones, and silent sand gardens.'
  },
  {
    id: 'loc-soho',
    name: 'Soho Roastery Lab',
    address: '42 Wardour St, Soho, London, W1D 4PX, UK',
    hours: '07:30 AM - 07:00 PM Mon-Fri, 09:00 AM - 06:00 PM Sat-Sun',
    phone: '+44-20-7890-1234',
    signatureDrink: 'The Smoked Honey Flat White',
    vibe: 'Industrial-minimalist, filled with the resonance of a 1950s Probat coffee roaster.'
  },
  {
    id: 'loc-brooklyn',
    name: 'Brooklyn Waterfront Boutique',
    address: '55 Water St, DUMBO, Brooklyn, NY 11201, USA',
    hours: '07:00 AM - 06:00 PM Daily',
    phone: '+1-718-901-2345',
    signatureDrink: 'Rosemary Cold Brew Tonic',
    vibe: 'Sun-drenched raw concrete, looking out directly over the East River and Manhattan skyline.'
  }
];
