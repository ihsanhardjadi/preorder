import AppLayout from "@/components/layout/AppLayout.tsx";
import PaginatedTable from "@/components/PaginatedTable.tsx";
import { useEffect, useState } from "react";
import type {Customer} from "@/schemas/customer.schema.ts";
import { Button } from "@/components/ui/button.tsx";
import CustomerFormModal from "@/pages/dashboard/customer/CustomerFormModal.tsx";
import { CustomerService } from "@/services/customer.service.ts";
import type {ColumnDef} from "@tanstack/react-table";
import {Eye, MessageCircleMore, Pencil, PencilLine, Plus, Trash2} from "lucide-react";
import { DeleteModal } from "@/components/DeleteModal.tsx";
import PaginatedCard from "@/components/PaginatedCard.tsx";
import {Dropdown, DropdownItem} from "flowbite-react";
import { openWhatsApp } from "@/utils/helper.ts";
import { confirmModal } from "@/stores/ModalStore.ts";

export default function CustomerPage() {
    const [data, setData] = useState<Array<Customer>>([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [search, setSearch] = useState("");
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState(false);
    const [selectedRow, setSelectedRow] = useState<Customer | null>(null);
    const [mode, setMode] = useState<"create" | "update" | "view">("create");

    const columns: ColumnDef<Customer, any>[] = [
        {
            accessorKey: "action",
            header: "Actions",
            cell: ({row}: any) => {
                return (
                    <div className={"flex items-center gap-2"}>
                        <Button
                            variant={"outline"}
                            className={"hover:opacity-70"}
                            onClick={() => handleAction(row.original, "view")}
                        >
                            <Eye />
                        </Button>
                        <Button
                            className={"bg-yellow-200 hover:opacity-95"}
                            onClick={() => handleAction(row.original, "update")}
                        >
                            <Pencil color={"black"}/>
                        </Button>
                        <Button
                            variant={"destructive"}
                            className={"hover:opacity-70"}
                            onClick={() => handleDelete(row.original)}
                        >
                            <Trash2 />
                        </Button>
                    </div>
                )
            },
            meta: {
                headerClass: "w-32",
                rowStyle: { textAlign: "center" },
                headerStyle: { textAlign: "center" },
            },
        },
        {
            accessorKey: "name",
            header: "Name",
        },
        {
            accessorKey: "email",
            header: "Email",
        },
        {
            accessorKey: "phone",
            header: "Phone",
        },
        {
            accessorKey: "address",
            header: "Adress",
        }
    ];

    const handleAction = (row: any, action: any) => {
        setSelectedRow(row);
        setMode(action);
        setModal(true);
    }

    const handleDelete = (row: any) => {
        setSelectedRow(row);
        confirmModal({
            title: "Delete Customer",
            bodyText: "Are you sure you want to delete this?",
            confirmText: "Delete!",
            cancelText: "Cancel",
            confirmClassName: "bg-red-400",
            onConfirm: () => { doDelete() },
        });
    }

    const doDelete = async () => {
        try {
            setLoading(true);
            await CustomerService.deleteCustomer(selectedRow as Customer);
            fetch();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    const fetch = async () => {
        setLoading(true);
        const res = await CustomerService.listCustomers({
            page,
            limit,
            search,
        });
        setData(res.data);
        setTotalPages(res.total_pages);
        setLoading(false);
    };

    const title = {
        update: "Update Customer",
        view: "Detail Customer",
        create: "Create Customer",
    }

    useEffect(() => {
        fetch();
    }, [page, limit, search]);

    return (
        <AppLayout title={"Customers"}>
            <PaginatedTable
                columns={columns}
                data={data}
                loading={loading}
                page={page}
                totalPages={totalPages}
                limit={limit}
                search={search}
                onPageChange={setPage}
                onLimitChange={(l) => {
                    setPage(1);
                    setLimit(l);
                }}
                onSearchChange={(s) => {
                    setPage(1);
                    setSearch(s);
                }}
                className={"hidden md:block"}
            >
                <Button
                    variant="outline"
                    color="primary"
                    title={"Customer"}
                    className={"bg-green-300 hover:bg-green-200"}
                    onClick={() => {
                        setModal(true);
                        setMode("create");
                        setSelectedRow(null);
                    }}
                >
                    <Plus/> <span className={"hidden md:flex"}>Create Customer</span>
                </Button>
            </PaginatedTable>

            <PaginatedCard
                data={data}
                page={page}
                totalPages={totalPages}
                limit={limit}
                search={search}
                onPageChange={setPage}
                onLimitChange={setLimit}
                onSearchChange={setSearch}
                className={"block md:hidden"}
                cardElement={(item, index) => (
                    <div className="flex flex-col gap-2 break-words">
                        {/* Header */}
                        <div className="flex justify-between items-center border-b bg-emerald-100 px-3 py-2">
                            <p className="font-semibold text-sm">{item.name}</p>
                            <Dropdown arrowIcon={false} label={<PencilLine className={"cursor-pointer"} size={16}/>} color="black">
                                <DropdownItem onClick={() => handleAction(item, 'view')}>Lihat</DropdownItem>
                                <DropdownItem onClick={() => handleAction(item, 'update')}>Ubah</DropdownItem>
                                <DropdownItem onClick={() => handleDelete(item)}>Hapus</DropdownItem>
                            </Dropdown>
                        </div>
                        {/* Body */}
                        <div className="flex flex-col px-3 pb-3">
                            <p className="text-xs text-gray-500">{item.email}</p>
                            <span className={"inline-flex items-center gap-2"}>
                                {item.phone}
                                <MessageCircleMore
                                    size={12}
                                    color={"green"}
                                    onClick={() => openWhatsApp(item.phone)}
                                />
                            </span>
                        </div>
                    </div>
                )}
            >
            </PaginatedCard>
            <CustomerFormModal
                title={title[mode]}
                mode={mode}
                isOpen={modal}
                onClose={(emit) => {
                    setModal(false);
                    if (emit === "success") fetch()
                }}
                initialValue={selectedRow as Customer}
            />
            <Button
                className={"absolute bottom-11 right-1 bg-green-400 rounded-3xl"}
                size={"icon"}
                onClick={() => {
                    setModal(true);
                    setMode("create");
                    setSelectedRow(null);
                }}
            >
                <Plus/>
            </Button>
        </AppLayout>
    );
}