export type ServiceCategoryId =
  | 'daily-cleaning'
  | 'cooking-kitchen'
  | 'heavy-lifting'
  | 'elder-patient-care'
  | 'other-custom';

export type ServiceArrangement = 'Hourly' | 'Daily' | 'Monthly' | 'One-Time' | 'Custom';

export interface ServiceCategory {
  id: ServiceCategoryId;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  arrangements: ServiceArrangement[];
  examples: string[];
  imagePath: string;
  startingPriceLabel: string;
  complianceNote?: string;
}

export interface BookingFormValues {
  fullName: string;
  mobileNumber: string;
  serviceId: ServiceCategoryId | '';
  arrangement: ServiceArrangement | '';
  preferredDate: string;
  preferredTime: string;
  address: string;
  requirements: string;
}