export interface PillProps {
    label: string
    icon: React.ComponentType<{ className?: string }>
}

export interface NavItem {
    href: string
    label: string
}

export interface Property {
    id: number;
    name: string;
    address: string;
}

export interface Media {
    id: string;
    filePath: string;
}

export interface Pricing {
    unitType: string;
    duration: PricingDuration;
    price: number;
    nights: number;
    discountRate: number | null;
}

export type UnitStatus =
    "booked" | "reserved" | "maintenance" | "available" | "occupied"

export type PricingDuration =
    | "one_night"
    | "weekly"
    | "monthly"
    | "custom";

export interface Unit {
    id: number;
    name: string;
    type: string;
    bedrooms: number;
    bathrooms: number;
    maxGuests: number;
    status: UnitStatus;
    property: Property;
    media: Media[];
    pricing: Pricing[];
}


export interface AgentType {
    name: string
    phone: string
    email: string
    imageURL: string | undefined
}

export interface HouseRule {
    icon: React.ComponentType<{ className?: string }>
    title: string
    description: string
}

export interface AttractionCardProps {
    image: string,
    name: string,
    description: string
    googleMapsURL: string
}

