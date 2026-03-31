import { useAuthStore } from "@/stores/AuthStore.ts";
import { useState } from "react";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate} from "react-router-dom";


export const LoginPage = () => {
    const setAuthStore = useAuthStore((state) => state.setAuth);
    const navigate = useNavigate();
    const [form, setForm] = useState({
        username: "",
        password: "",
    })

    const doLogin = () => {
        setAuthStore(form);
        // navigate("/dashboard");
    }

    return (
        <div className={"flex flex-1 flex-col gap-3 justify-center w-1/2 self-center"}>
            <img
                src={"/icons/preorder_main_transparent.png"}
                alt={"logo"}
                width={"50%"}
                height={"50%"}
                className={"self-center pb-4"}
            />
            <span className={"text-md font-bold self-center"}>Please log in to proceed</span>
            <div>
                <label className="text-sm font-medium text-gray-700">Username</label>
                <input
                    type="text"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Username"
                />
            </div>
            <div>
                <label className="text-sm font-medium text-gray-700">Password</label>
                <input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Username"
                />
            </div>
            <div className={"flex justify-end gap-3"}>
                <Button
                    className={"bg-gray-200 text-black"}
                    onClick={() => {
                        doLogin();
                    }}
                >Login</Button>
            </div>
        </div>
    )
}