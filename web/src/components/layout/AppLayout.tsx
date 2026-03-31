import {useEffect, useState} from "react";
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Footer from "./Footer";
import { useModalStore } from "@/stores/ModalStore.ts";

interface AppLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function AppLayout({ children, title }: Readonly<AppLayoutProps>) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const isModalOpen = useModalStore((state) => state.isOpen);

    return (
        <div className={`flex h-full w-full overflow-hidden ${isModalOpen ? "blur-sm" : ""}`}>
            <Sidebar
                mobileOpen={mobileOpen}
                collapsed={collapsed}
                onCloseMobile={() =>
                    setMobileOpen(false)
                }
                onToggleCollapse={() =>
                    setCollapsed(!collapsed)
                }
            />
            <div className="flex flex-col flex-1 w-full">
                <Topbar
                    onMenuClick={() =>
                        setMobileOpen(true)
                    }
                    pageTitle={title}
                />
                <main className="flex-1 overflow-y-auto bg-gray-100 p-4 md:p-6">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
}
