import { create } from "zustand";

interface BookingState {
  selectedServiceId: string | null;
  selectedArtistId: string | null;
  preferredDate: string | null;
  notes: string;
  setSelectedServiceId: (id: string | null) => void;
  setSelectedArtistId: (id: string | null) => void;
  setPreferredDate: (date: string | null) => void;
  setNotes: (notes: string) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedServiceId: null,
  selectedArtistId: null,
  preferredDate: null,
  notes: "",
  setSelectedServiceId: (selectedServiceId) => set({ selectedServiceId }),
  setSelectedArtistId: (selectedArtistId) => set({ selectedArtistId }),
  setPreferredDate: (preferredDate) => set({ preferredDate }),
  setNotes: (notes) => set({ notes }),
  resetBooking: () =>
    set({
      selectedServiceId: null,
      selectedArtistId: null,
      preferredDate: null,
      notes: "",
    }),
}));
