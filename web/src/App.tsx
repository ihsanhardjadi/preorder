import "./index.css";
import {Navigate, Outlet, Route, Routes } from "react-router-dom";
import { NotFoundPage } from "@/pages/404.tsx";
import CustomerPage from "@/pages/dashboard/customer/CustomerPage.tsx";
import { initializeDatabase } from "@/db/initializeDatabase.ts";
import { DashboardPage } from "@/pages/dashboard/DashboardPage.tsx";
import { useAuthStore } from "@/stores/AuthStore.ts";
import { LoginPage } from "@/pages/LoginPage.tsx";

initializeDatabase();

export function RootRedirect() {
    const { auth, hasHydrated } = useAuthStore();

    if (!hasHydrated) {
        return <div>Loading...</div>;
    }

    return <Navigate to={Object.keys(auth).length > 0 ? "/dashboard" : "/login"} replace />;
}

export function PublicRoute() {
    const { auth, hasHydrated } = useAuthStore();
    if (!hasHydrated) {
        return (<div>Loading...</div>);

    }

    if (Object.keys(auth).length > 0) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export function ProtectedRoute() {
    const { auth, hasHydrated } = useAuthStore();
    if (!hasHydrated) {
        return (<div>Loading...</div>);
    }

    if (Object.keys(auth).length === 0) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export function App() {
    return (
        <Routes>
            <Route path="/" element={<Outlet />}>

                <Route index element={<RootRedirect />} />

                <Route element={<PublicRoute />}>
                    <Route path="login" element={<LoginPage />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route path="dashboard"
                           element={<DashboardPage />}
                           handle={{title: "Dashboard"}}
                    />
                    <Route path="customers" element={<CustomerPage />} />
                    <Route path="orders" element={<CustomerPage />} />
                </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}

export default App;
