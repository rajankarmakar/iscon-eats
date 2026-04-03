import { create } from "zustand";
import { IFilterState } from "@/types";

interface FilterStore extends IFilterState {
  setSearch: (search: string) => void;
  setDivision: (division: string) => void;
  setDistrict: (district: string) => void;
  setUpazila: (upazila: string) => void;
  resetFilters: () => void;
}

const initialState: IFilterState = {
  search: "",
  division: "",
  district: "",
  upazila: "",
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...initialState,
  setSearch: (search) => set({ search }),
  setDivision: (division) => set({ division, district: "", upazila: "" }),
  setDistrict: (district) => set({ district, upazila: "" }),
  setUpazila: (upazila) => set({ upazila }),
  resetFilters: () => set(initialState),
}));
