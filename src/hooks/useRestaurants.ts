import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { IRestaurant, IRestaurantInput, IUserProfile, PaginatedRestaurants } from "@/types";

// ─── Restaurant Hooks ────────────────────────────────────────────────────────

interface RestaurantFilters {
  search?: string;
  division?: string;
  district?: string;
  upazila?: string;
  page?: number;
}

export function useRestaurants(filters: RestaurantFilters = {}) {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.division) params.set("division", filters.division);
  if (filters.district) params.set("district", filters.district);
  if (filters.upazila) params.set("upazila", filters.upazila);
  if (filters.page) params.set("page", String(filters.page));

  return useQuery<PaginatedRestaurants>({
    queryKey: ["restaurants", filters],
    queryFn: async () => {
      const { data } = await axios.get(`/api/restaurants?${params.toString()}`);
      return data;
    },
    staleTime: 30_000,
  });
}

export function useRestaurant(id: string) {
  return useQuery<IRestaurant>({
    queryKey: ["restaurant", id],
    queryFn: async () => {
      const { data } = await axios.get(`/api/restaurants/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateRestaurant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: IRestaurantInput) => {
      const { data } = await axios.post("/api/restaurants", input);
      return data as IRestaurant;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["restaurants"] });
    },
  });
}

// ─── User Profile Hooks ──────────────────────────────────────────────────────

export function useUserProfile() {
  return useQuery<IUserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const { data } = await axios.get("/api/users");
      return data;
    },
  });
}

export function useUpdateUserProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: Partial<IUserProfile>) => {
      const { data } = await axios.patch("/api/users", input);
      return data as IUserProfile;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}
