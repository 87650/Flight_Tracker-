import { create } from 'zustand';

const useAppStore = create((set, get) => ({
    // Aircraft data
    aircraft: [],
    setAircraft: (aircraft) => set({ aircraft }),

    // Selected aircraft
    selectedAircraft: null,
    setSelectedAircraft: (aircraft) => set({ selectedAircraft: aircraft }),

    // Loading state
    isLoading: true,
    setIsLoading: (isLoading) => set({ isLoading }),

    // Error state
    error: null,
    setError: (error) => set({ error }),

    // Filters
    filters: {
        minAltitude: 0,
        maxAltitude: 15000, // meters
        minSpeed: 0,
        maxSpeed: 300, // m/s
        airlines: [],
        showOnGround: false
    },
    setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters }
    })),

    // UI state
    showFiltersPanel: false,
    toggleFiltersPanel: () => set((state) => ({
        showFiltersPanel: !state.showFiltersPanel
    })),

    showStatsPanel: true,
    toggleStatsPanel: () => set((state) => ({
        showStatsPanel: !state.showStatsPanel
    })),

    // Map viewport
    viewport: {
        longitude: 0,
        latitude: 20,
        zoom: 2,
        pitch: 0,
        bearing: 0
    },
    setViewport: (viewport) => set({ viewport }),

    // Get filtered aircraft
    getFilteredAircraft: () => {
        const state = get();
        const { aircraft, filters } = state;

        return aircraft.filter(plane => {
            // Altitude filter
            const altitude = plane.altitude || 0;
            if (altitude < filters.minAltitude || altitude > filters.maxAltitude) {
                return false;
            }

            // Speed filter
            const speed = plane.velocity || 0;
            if (speed < filters.minSpeed || speed > filters.maxSpeed) {
                return false;
            }

            // On ground filter
            if (!filters.showOnGround && plane.on_ground) {
                return false;
            }

            return true;
        });
    }
}));

export default useAppStore;
