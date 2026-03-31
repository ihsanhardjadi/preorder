import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { Button } from "@/components/ui/button.tsx";
import { useModalStore } from "@/stores/ModalStore.ts";
import { createPortal } from "react-dom";

export const ConfirmationModal = () => {
    const { isOpen, stack, hide } = useModalStore();
    const config = stack.at(- 1);

    if (!config) return null;

    const handleConfirm = () => {
        hide();
        config.onConfirm();
    };

    const handleCancel = () => {
        hide();
        config.onCancel?.();
    };

    const element = () => {
        return (
            <Modal show={isOpen} onClose={handleCancel} size={config.size || "3xl"} position="center">
                <ModalHeader className="border-b p-6 border-gray-200">
                    {config.title || "Confirmation"}
                </ModalHeader>
                <ModalBody>
                    {config.bodyText || "Are you sure you want to do this?"}
                </ModalBody>
                <ModalFooter className="border-t border-gray-200 flex justify-end gap-3 p-4">
                    <Button onClick={handleCancel} variant="outline" className={`px-4 py-2 ${config.cancelClassName}`}>
                        {config.cancelText || "No"}
                    </Button>
                    <Button onClick={handleConfirm} className={`px-4 py-2 ${config.confirmClassName}`}>
                        {config.confirmText || "Yes"}
                    </Button>
                </ModalFooter>
            </Modal>
        )
    }

    return createPortal(element(), document.body);
};