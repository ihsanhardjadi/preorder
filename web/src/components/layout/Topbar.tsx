import { Menu, Settings } from "lucide-react";
import { Dropdown, DropdownItem } from "flowbite-react";
import { useAuthStore } from "@/stores/AuthStore.ts";
import { useCallback } from "react";
import { confirmModal } from "@/stores/ModalStore.ts";

interface TopbarProps {
    onMenuClick: () => void;
    pageTitle?: string;
}

export default function Topbar({ onMenuClick, pageTitle }: Readonly<TopbarProps>) {
    const authStore = useAuthStore();

    const doLogout = () => {
        confirmModal({
            title: "Logout",
            bodyText: "Are you sure you want to log out?",
            confirmText: "Logout",
            cancelText: "No",
            confirmClassName: "bg-green-400",
            onConfirm: logoutCallback,
        });
    }

    const logoutCallback = useCallback(() => {
        authStore.setAuth({});
    }, [])

    return (
        <header className="h-14 bg-white border-b flex items-center px-4 md:px-6 gap-4">
            <button
                className="md:hidden"
                onClick={onMenuClick}
            >
                <Menu size={22} />
            </button>
            <div className={"flex w-full items-center justify-between"}>
                <h1 className="font-semibold">
                    { pageTitle || "Page Title" }
                </h1>
                <Dropdown arrowIcon={false} label={<Settings className={"cursor-pointer"}/>} inline>
                    <DropdownItem>Change Password</DropdownItem>
                    <DropdownItem onClick={() => doLogout() }>Logout</DropdownItem>
                </Dropdown>
            </div>
        </header>
    );
}
