import type { ServiceCategory } from '../types/service';

export const CONTACT_INFO = {
  phoneDisplay: '+91 8017682397',
  phoneHref: 'tel:+918017682397',
  whatsappHref: 'https://wa.me/918017682397',
  location: 'Burdwan (Bardhaman), West Bengal, India',
  tagline: 'TRUSTED HELP, HAPPY HOMES.',
  philosophy: 'A helping hand makes a happy home.',
};

export const CORE_SERVICES: ServiceCategory[] = [
  {
    id: 'daily-cleaning',
    number: '01',
    title: 'Daily House Cleaning',
    shortDescription:
      'Dependable household cleaning assistance for spotless rooms, kitchens, and everyday upkeep.',
    fullDescription:
      'Structured daily, hourly, or monthly household cleaning support tailored for homes and apartments across Burdwan.',
    arrangements: ['Hourly', 'Daily', 'Monthly'],
    examples: [
      'General home cleaning',
      'Room cleaning & dusting',
      'Kitchen cleaning',
      'Bathroom cleaning',
      'Regular household maintenance',
    ],
    imagePath: '/services/cleaning.jpg',
    startingPriceLabel: 'Hourly / Daily / Monthly',
  },
  {
    id: 'cooking-kitchen',
    number: '02',
    title: 'Cooking & Kitchen Help',
    shortDescription:
      'Hygienic everyday meal preparation, chopping, and reliable kitchen support for busy families.',
    fullDescription:
      'Experienced home cooks and kitchen helpers for daily Bengali and Indian home-style meal prep and kitchen upkeep.',
    arrangements: ['Hourly', 'Daily', 'Monthly'],
    examples: [
      'Everyday meal preparation',
      'Kitchen assistance & prep',
      'Food preparation',
      'General kitchen support',
    ],
    imagePath: '/services/cooking.jpg',
    startingPriceLabel: 'Hourly / Daily / Monthly',
  },
  {
    id: 'heavy-lifting',
    number: '03',
    title: 'Heavy Lifting & Shifting',
    shortDescription:
      'Safe, organised manpower for furniture rearrangement, appliance moving, and local household shifting.',
    fullDescription:
      'On-demand physical assistance for moving heavy household items, rearranging rooms, or shifting within Burdwan.',
    arrangements: ['One-Time', 'Hourly'],
    examples: [
      'Furniture movement',
      'Household shifting assistance',
      'Heavy-item lifting',
      'Local moving support',
    ],
    imagePath: '/services/shifting.jpg',
    startingPriceLabel: 'On-Demand / Hourly',
  },
  {
    id: 'elder-patient-care',
    number: '04',
    title: 'Elder & Patient Care',
    shortDescription:
      'Compassionate, respectful non-medical household support and daily routine assistance for seniors.',
    fullDescription:
      'Dedicated household companionship and everyday non-medical assistance so elders and recovering family members feel supported at home.',
    arrangements: ['Daily', 'Monthly', 'Hourly'],
    examples: [
      'Everyday household assistance',
      'Basic non-medical support',
      'Assistance with daily activities',
      'Care-related service coordination',
    ],
    imagePath: '/services/elder-care.jpg',
    startingPriceLabel: 'Daily / Monthly',
    complianceNote:
      'Any regulated medical or nursing activity is handled only through appropriately qualified personnel and applicable requirements.',
  },
  {
    id: 'other-custom',
    number: '05',
    title: 'Other / Custom Service',
    shortDescription:
      'Need specific household assistance? Share your requirement and our Burdwan team will coordinate it.',
    fullDescription:
      'A flexible category for household help outside our four standard services—evaluated and matched manually by SAHAYATA coordinators.',
    arrangements: ['Custom', 'Hourly', 'Daily'],
    examples: [
      'Event or festival home prep',
      'Post-renovation cleanup support',
      'Custom household errands',
      'Tailored family assistance',
    ],
    imagePath: '/services/custom.jpg',
    startingPriceLabel: 'Custom Quote',
  },
];