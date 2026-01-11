export interface CardProps {
  image: string;
  title: string;
  description: string;
  price: number;
}

export interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}

interface OffersProps {
  bed: string;
  shower: string;
  occupants: string;
}


interface AddressProps {
  state: string;
  city: string;
  country: string;
}

export interface PropertyProps {
  name: string;
  address: AddressProps;
  rating: number;
  category: string[];
  price: number;
  offers: OffersProps;
  image: string;
  discount: string;
}

export type PropertyCardProps = Pick<PropertyProps, "name" | "rating" | "price" | "image"> 

export type BookingDetailsProps = {
    propertyName: string,
    price: number,
    bookingFee: number,
    totalNights: number,
    startDate: string
  };

  export type Review = {
    avatar: string
    name: string
    rating: number
    comment: string
  }

  export type ReviewSectionProps = {
    propertyId: string | number
  }