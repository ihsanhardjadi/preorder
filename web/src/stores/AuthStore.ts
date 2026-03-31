import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore {
    auth: object;
    hasHydrated: boolean;
    setAuth: (data: object) => void;
    setHasHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            auth: {},
            hasHydrated: false,
            setAuth: (auth) => set({ auth }),
            setHasHydrated: (state) => set({ hasHydrated: state }),
        }),
        {
            name: "auth-storage",
            onRehydrateStorage: () => (state, error) => {
                if (error) {
                    console.error("Rehydration failed:", error);
                }
                state?.setHasHydrated(true);
            },
        }
    )
);

useAuthStore.persist.rehydrate();
