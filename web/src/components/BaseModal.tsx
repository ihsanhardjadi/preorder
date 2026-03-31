import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import React, {useEffect} from "react";
import { Button } from "@/components/ui/button.tsx";
import { useModalStore } from "@/stores/ModalStore.ts";

interface Props {
    title: string;
    isOpen: boolean;
    onClose: () => void;
    onConfirm?: () => void;
    confirmButtonText?: string;
    children?: React.ReactNode;
    bodyClass?: string;
    headerClass?: string;
    footerClass?: string;
    size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl";
    isReadOnly?: boolean;
}

export function BaseModal(props: Readonly<Props>) {
    const confirm = () => {
        props.onConfirm?.();
    };

    const setGlobalOpen = useModalStore((state) => state.setOpen);

    useEffect(() => {
        setGlobalOpen(props.isOpen);
    }, [props.isOpen, setGlobalOpen]);

    return (
        <Modal
            show={props.isOpen}
            onClose={() => {
                props.onClose();
                setGlobalOpen(false);
            }}
            size={props.size}
            dismissible
            position={"center"}
        >
            <ModalHeader className={`border-b p-6 border-gray-200 ${props.headerClass}`}>
                {props.title}
            </ModalHeader>
            <div className={"border border-gray-200 font-bold"}></div>

            <ModalBody className={`p-6 ${props.bodyClass}`}>
                {props.children}
            </ModalBody>

            <ModalFooter className={`border-t border-gray-200 flex justify-end gap-3 p-4 ${props.footerClass}`}>
                <Button
                    onClick={props.onClose}
                    className="px-4 py-2"
                    variant={"outline"}
                >
                    Close
                </Button>
                <Button
                    color="blue"
                    onClick={confirm}
                    className="px-4 py-2 bg-green-400 hover:bg-green-300"
                    variant={"ghost"}
                    hidden={props.isReadOnly}
                >
                    { props.confirmButtonText || 'Confirm' }
                </Button>
            </ModalFooter>
        </Modal>
    );
}