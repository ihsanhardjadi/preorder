import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { Button } from "@/components/ui/button.tsx";
import React, { useEffect } from "react";
import { Trash2 } from "lucide-react";
import { useModalStore } from "@/stores/ModalStore.ts";

interface Props {
    show: boolean,
    onConfirm: () => void,
    onCancel: () => void,
    confirmText?: string,
    cancelText?: string,
    title: string,
    bodyText?: string,
}

export const DeleteModal = (props: Props) => {

    const setGlobalOpen = useModalStore((state) => state.setOpen);
    const confirm = () => {
        setGlobalOpen(false);
        props.onConfirm();
    }

    useEffect(() => {
        setGlobalOpen(props.show);
    }, [props.show, setGlobalOpen]);

    return (
        <Modal show={props.show} onClose={props.onCancel} size={"3xl"} position={"center"}>
            <ModalHeader className={`border-b p-6 border-gray-200`}>
                {props.title || "Confirmation Delete"}
            </ModalHeader>
            <div className={"border border-gray-200 font-bold"}></div>
            <ModalBody>
                { props.bodyText || "Are you sure you want to delete this data?" }
            </ModalBody>
            <ModalFooter className={"border-t border-gray-200 flex justify-end gap-3 p-4"}>
                <Button
                    onClick={() => {
                        setGlobalOpen(false);
                        props.onCancel()
                    }}
                    className="px-4 py-2"
                    variant={"outline"}
                >
                    { props.cancelText || "Cancel"}
                </Button>
                <Button
                    color="blue"
                    onClick={confirm}
                    className="px-4 py-2"
                    variant={"destructive"}
                >
                    <Trash2 /> {props.confirmText || "Confirm!"}
                </Button>
            </ModalFooter>
        </Modal>
    )
}