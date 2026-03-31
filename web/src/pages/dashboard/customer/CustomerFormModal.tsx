import { BaseModal } from "@/components/BaseModal.tsx";
import { useState, useCallback, useEffect } from "react";
import { customerSchema, type Customer } from "@/schemas/customer.schema";
import { CustomerService } from "@/services/customer.service.ts";
import {confirmModal} from "@/stores/ModalStore.ts";

interface Props {
    title: string;
    initialValue?: Customer;
    mode?: string;
    isOpen: boolean;
    onClose: (emit?: string) => void;
}

const CustomerFormModal = (props: Props) => {
    const getEmptyCustomer = (): Customer => ({
        _id: '',
        name: '',
        type: "customer",
        email: '',
        phone: '',
        address: '',
        created_at: null,
        deleted_at: null,
        created_by: null,
        updated_by: null
    });

    const isReadOnly = props.mode === "view";

    const [form, setForm] = useState<Customer>(props.initialValue || getEmptyCustomer);

    const handleSubmit = () => {
        confirmModal({
            title: `Confirmation ${props.mode === 'create' ? "Save" : "Update"}`,
            bodyText: "Are you sure to save this data?",
            confirmText: "Save",
            cancelText: "Cancel",
            confirmClassName: "bg-green-400 text-black",
            onConfirm: () => doSubmit
        })
    }

    const doSubmit = useCallback( async () => {
        try {
            if (props.mode === "create") {
                await CustomerService.saveCustomer(form);
            } else {
                await CustomerService.updateCustomer(form);
            }
        } catch (e) {
            console.error(e);
        } finally {
            props.onClose("success");
        }
    }, [props.mode, form, props.onClose]);

    useEffect(() => {
        setForm(props.initialValue || getEmptyCustomer);
    }, [props.initialValue]);

    return (
        <BaseModal
            isOpen={props.isOpen}
            title={props.title}
            onClose={() => {
                props.onClose("")
            }}
            onConfirm={() => {
                handleSubmit()
            }}
            size={"3xl"}
            bodyClass={"w-full"}
            isReadOnly={isReadOnly}
            confirmButtonText={"Save"}
        >
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        placeholder="Enter name"
                        readOnly={isReadOnly}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        placeholder="Enter email"
                        readOnly={isReadOnly}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        placeholder="Enter phone"
                        readOnly={isReadOnly}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Address</label>
                    <textarea
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                        placeholder="Enter address"
                        rows={3}
                        readOnly={isReadOnly}
                    />
                </div>
            </div>
        </BaseModal>
    )
}
export default CustomerFormModal