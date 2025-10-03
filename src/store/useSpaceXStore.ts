import { create } from "zustand";
import { getLaunches, getRockets, getCompany } from "@/services/space-x-api";

interface SpaceXState {
    launches: any[];
    rockets: any[];
    company: any | null;
    fetchLaunches: () => Promise<void>;
    fetchRockets: () => Promise<void>;
    fetchCompany: () => Promise<void>;
}

export const useSpaceXStore = create<SpaceXState>((set) => ({
    launches: [],
    rockets: [],
    company: null,
    fetchLaunches: async () => {
        const data = await getLaunches();
        set({ launches: data });
    },
    fetchRockets: async () => {
        const data = await getRockets();
        set({ rockets: data });
    },
    fetchCompany: async () => {
        const data = await getCompany();
        set({ company: data });
    },
}));
