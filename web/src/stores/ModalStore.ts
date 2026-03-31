import { create } from "zustand";

interface ModalConfig {
    title: string;
    bodyText?: string;
    confirmText?: string;
    cancelText?: string;
    size?: string;
    onConfirm: () => void;
    onCancel?: () => void;
    cancelClassName?: string;
    confirmClassName?: string;
}

interface ModalStore {
    stack: ModalConfig[];
    isOpen: boolean;
    show: (config: ModalConfig) => void;
    hide: () => void;
    setOpen: (open: boolean) => void;
}

export const useModalStore = create<ModalStore>((set) => ({
    stack: [],
    isOpen: false,
    show: (config) => set((state) => ({
        stack: [...state.stack, config],
        isOpen: true,
    })),
    hide: () => set((state) => {
        const newStack = state.stack.slice(0, -1);
        return {
            stack: newStack,
            isOpen: newStack.length > 0,
        };
    }),
    setOpen: (open) => set({ isOpen: open }),
}));

export const confirmModal = (config: ModalConfig) => {
    useModalStore.getState().show(config);
};
