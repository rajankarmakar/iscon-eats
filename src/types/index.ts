export interface IRestaurant {
  _id: string;
  name: string;
  address: string;
  division: string;
  district: string;
  upazila?: string;
  phone?: string;
  imageUrl?: string;
  mapUrl?: string;
  addedBy: string;
  addedByName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IRestaurantInput {
  name: string;
  address: string;
  division: string;
  district: string;
  upazila?: string;
  phone?: string;
  imageUrl?: string;
  mapUrl?: string;
}

export interface IUserProfile {
  _id: string;
  clerkId: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  imageUrl?: string;
  createdAt: string;
}

export interface IFilterState {
  search: string;
  division: string;
  district: string;
  upazila: string;
}

export interface PaginatedRestaurants {
  restaurants: IRestaurant[];
  total: number;
  page: number;
  totalPages: number;
}
