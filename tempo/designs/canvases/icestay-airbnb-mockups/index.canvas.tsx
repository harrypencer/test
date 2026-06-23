import type { TempoPage, TempoStoryboard, TempoRouteStoryboard } from 'tempo-sdk';
import { CategoryBar } from '@/components/airbnb/CategoryBar';
import { HomePage } from '@/components/airbnb/HomePage';
import { NavBar } from '@/components/airbnb/NavBar';
import { PropertyCard } from '@/components/airbnb/PropertyCard';
import { PropertyDetail } from '@/components/airbnb/PropertyDetail';
import { SearchBar } from '@/components/airbnb/SearchBar';

const page: TempoPage = {
  name: "IceStay Airbnb Mockups",
};

export default page;

export const HomePageFull: TempoStoryboard = {
  render: () => <HomePage />,
  name: "Home Page - Full View",
  layout: { x: 0, y: 0, width: 1440, height: 900 },
};

export const PropertyDetailFull: TempoStoryboard = {
  render: () => <PropertyDetail />,
  name: "Property Detail Page",
  layout: { x: 1490, y: 0, width: 1440, height: 900 },
};

export const NavBarComponent: TempoStoryboard = {
  render: () => <NavBar />,
  name: "Navigation Bar",
  layout: { x: 0, y: 950, width: 1440, height: 80 },
};

export const SearchBarComponent: TempoStoryboard = {
  render: () => <SearchBar />,
  name: "Search Bar",
  layout: { x: 0, y: 1080, width: 800, height: 100 },
};

export const CategoryBarComponent: TempoStoryboard = {
  render: () => <CategoryBar />,
  name: "Category Filter Bar",
  layout: { x: 0, y: 1230, width: 1440, height: 90 },
};

export const PropertyCardComponent: TempoStoryboard = {
  render: () => <PropertyCard />,
  name: "Property Card",
  layout: { x: 0, y: 1370, width: 320, height: 400 },
};
