export interface NewsItem {
  id: number;
  title: string;
  date: string; // ISO date string or formatted string
  description: string;
  imageUrl: string;
}

export interface StatItem {
  id: number;
  value: number;
  label: string;
  suffix?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}

export interface FacilityItem {
  id: number;
  name: string;
  count?: string; // e.g. "450+ livres"
  iconName: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  text: string;
}