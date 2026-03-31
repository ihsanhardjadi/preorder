import {
    X, ChevronLeft, LayoutDashboard, Users, ShoppingCart
} from "lucide-react";
import { Link } from 'react-router-dom';

interface SidebarProps {
    mobileOpen: boolean;
    collapsed: boolean;
    onCloseMobile: () => void;
    onToggleCollapse: () => void;
}

export default function Sidebar({ mobileOpen, collapsed, onCloseMobile, onToggleCollapse }: Readonly<SidebarProps>) {
    const pathname = window.location.pathname;
    const firstSegment = pathname.split('/').filter(Boolean)[0] || '';

    return (
        <>
            <div className={`fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity 
                    ${mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
                `}
                onClick={onCloseMobile}
            />
            <aside
                className={`fixed md:static z-50 top-0 left-0 h-full bg-gray-900 text-white flex flex-col transition-all duration-200 
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 
                    ${collapsed ? "md:w-18" : "md:w-64"} w-64
                `}
            >
                <div className="flex items-center justify-between p-4 border-b border-gray-700">
                    {!collapsed && (
                        <span className="font-bold text-lg">
                            <img src={"/icons/preorder_main_transparent.png"} alt="logo" width={100} height={100}/>
                        </span>
                    )}
                    <button
                        className="hidden md:block place-content-center"
                        onClick={onToggleCollapse}
                    >
                        <ChevronLeft size={18} className={`transition-transform ${collapsed ? "rotate-180" : ""}`}/>
                    </button>
                    <button
                        className="md:hidden"
                        onClick={onCloseMobile}
                    >
                        <X size={20}/>
                    </button>
                </div>
                <nav className="flex-1 p-2 space-y-1">
                    <NavItem
                        icon={<LayoutDashboard size={18}/>}
                        label="Dashboard"
                        href={"/dashboard"}
                        collapsed={collapsed}
                        isActive={firstSegment === "dashboard"}

                    />
                    <NavItem
                        icon={<Users size={18}/>}
                        label="Customers"
                        href={"/customers"}
                        collapsed={collapsed}
                        isActive={firstSegment === "customers"}
                    />
                    <NavItem
                        icon={<ShoppingCart size={18}/>}
                        label="Orders"
                        href={"/orders"}
                        collapsed={collapsed}
                        isActive={firstSegment === "orders"}
                    />
                </nav>
            </aside>
        </>);
}

function NavItem({ icon, label, collapsed, className, isActive, href }: Readonly<{
    icon: React.ReactNode; label: string; collapsed: boolean; className?: string; isActive: boolean; href: string
}>) {
    return (
        <Link
            to={href || "#"}
            className={`flex items-center gap-3 w-full p-2 rounded transition-colors
                ${isActive
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-800"
            } 
                ${className || ""}`}
        >
            {icon}
            {!collapsed && (<span>{label}</span>)}
        </Link>
    );
}
