import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    type ColumnDef,
} from "@tanstack/react-table";
import {ChevronLeft, ChevronRight} from "lucide-react";

declare module '@tanstack/react-table' {
    interface ColumnMeta<TData, TValue> {
        headerClass?: string;
        rowClass?: string;
        headerStyle?: React.CSSProperties;
        rowStyle?: React.CSSProperties;
    }
}

type Props<T> = {
    columns: ColumnDef<T, any>[];
    data: T[];
    loading?: boolean;

    page: number;
    totalPages: number;
    limit: number;
    search: string;

    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
    onSearchChange: (value: string) => void;

    children?: React.ReactNode;
    className?: string;
};

const LIMIT_OPTIONS = [5, 10, 20, 50, 100];

export default function PaginatedTable<T>({
                                      columns,
                                      data,
                                      loading = false,
                                      page,
                                      totalPages,
                                      limit,
                                      search,
                                      onPageChange,
                                      onLimitChange,
                                      onSearchChange,
                                      children,
                                      className,
                                  }: Readonly<Props<T>>) {
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    const renderPagination = () => {
        const pages: (number | "...")[] = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);

            if (page > 3) pages.push("...");

            const start = Math.max(2, page - 1);
            const end = Math.min(totalPages - 1, page + 1);

            for (let i = start; i <= end; i++) pages.push(i);

            if (page < totalPages - 2) pages.push("...");

            pages.push(totalPages);
        }

        return pages;
    };

    const pages = renderPagination();

    return (
        <div className={`flex flex-col border rounded-lg bg-white ${className}`}>
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b gap-4">
                <div>{children}</div>

                <input
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="border rounded px-3 py-1 w-1/2"
                />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                    {table.getHeaderGroups().map((hg) => (
                        <tr key={hg.id}>
                            {hg.headers.map((header) => (
                                <th key={header.id}
                                    className={`p-3 text-left ${header.column.columnDef.meta?.headerClass || ''}`}
                                    style={header.column.columnDef.meta?.headerStyle}
                                >
                                    {flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                                </th>
                            ))}
                        </tr>
                    ))}
                    </thead>

                    <tbody>
                    {loading ? (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="p-8 text-center text-gray-500"
                            >
                                Loading...
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="p-8 text-center text-gray-500"
                            >
                                No data available
                            </td>
                        </tr>
                    ) : (
                        table.getRowModel().rows.map((row, index) => (
                            <tr
                                key={row.id}
                                className={`border-t hover:bg-gray-50 transition ${index % 2 === 0 ? "bg-gray-200" : ""}`}
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <td key={cell.id}
                                        className={`p-3 ${cell.column.columnDef.meta?.rowClass || ''}`}
                                        style={cell.column.columnDef.meta?.rowStyle}
                                    >
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center p-4 border-t">
                <div className="flex items-center gap-4">
                    <select
                        value={limit}
                        onChange={(e) => onLimitChange(Number(e.target.value))}
                        className="border rounded px-2 py-1"
                    >
                        {LIMIT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                                {opt}
                            </option>
                        ))}
                    </select>

                <div className="text-sm text-gray-500 flex gap-0.5">
                        <span>
                            Page <span className="font-medium text-gray-700">{page}</span> / {totalPages}
                        </span>
                        <span>
                            Rows {" | "}
                            <span className="font-medium text-gray-700">
                                {(page - 1) * limit + 1}–{Math.min(page * limit, (totalPages - 1) * limit + data.length)}
                            </span>{" "} of {" "} <span className="font-medium text-gray-700">
                                {(totalPages - 1) * limit + data.length}
                            </span>
                        </span>
                    </div>
                </div>


                <div className="flex items-center gap-1">
                    <button
                        disabled={page === 1}
                        onClick={() => onPageChange(page - 1)}
                        className="px-2 py-1 border rounded disabled:opacity-40"
                    >
                        <ChevronLeft size={"16"}/>
                    </button>

                    {pages.map((p, i) =>
                            p === "..." ? (
                                <span key={i} className="px-2">...</span>
                            ) : (
                                <button
                                    key={p}
                                    onClick={() => onPageChange(p)}
                                    className={`px-3 py-1 border rounded ${
                                        p === page
                                            ? "bg-blue-500 text-white"
                                            : "hover:bg-gray-100"
                                    }`}
                                >
                                    {p}
                                </button>
                            )
                    )}

                    <button
                        disabled={page === totalPages}
                        onClick={() => onPageChange(page + 1)}
                        className="px-2 py-1 border rounded disabled:opacity-40"
                    >
                        <ChevronRight size={16}/>
                    </button>
                </div>
            </div>
        </div>
    );
}