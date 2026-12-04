import type { Customer } from '@/types';
import { img } from './images';

/**
 * Major direct customers (logos read from the corporate deck).
 * NOTE: the deck shows "Spacenex"; your brief said "Spacenes". Please confirm the spelling.
 * The Zetwerk logo is a vector in the deck and could not be rasterised: add /public/images/customers/zetwerk.webp
 * and uncomment the line below.
 */
export const CUSTOMERS: Customer[] = [
  { name: 'Aequs', logo: img('customers/aequs', 'Aequs logo') },
  { name: 'ISRO', logo: img('customers/isro', 'ISRO logo') },
  { name: 'HAL', logo: img('customers/hal', 'Hindustan Aeronautics Limited logo') },
  { name: 'Wipro', logo: img('customers/wipro', 'Wipro logo') },
  { name: 'Hubs, a Protolabs company', logo: img('customers/hubs', 'Hubs logo') },
  { name: 'Ace Inotec', logo: img('customers/ace-inotec', 'Ace Inotec logo') },
  { name: 'Dynamatic Technologies', logo: img('customers/dynamatic', 'Dynamatic Technologies logo') },
  { name: 'Tata Sikorsky', logo: img('customers/tata-sikorsky', 'Tata Sikorsky logo') },
  { name: 'Orluck', logo: img('customers/orluck', 'Orluck logo') },
  { name: 'Mahindra Aerospace', logo: img('customers/mahindra-aerospace', 'Mahindra Aerospace logo') },
  { name: 'Spacenex', logo: img('customers/spacenex', 'Spacenex logo') },
  { name: 'UniMech', logo: img('customers/unimech', 'UniMech logo') },
  { name: 'Heico', logo: img('customers/heico', 'Heico logo') },
  { name: 'Universal Alloy Corporation', logo: img('customers/uac', 'Universal Alloy Corporation logo') },
  // { name: 'Zetwerk', logo: img('customers/zetwerk', 'Zetwerk logo') },
];
