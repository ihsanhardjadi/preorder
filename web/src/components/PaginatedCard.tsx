import { ChevronLeft, ChevronRight } from "lucide-react";

declare module '@tanstack/react-table' {
    interface ColumnMeta<TData, TValue> {
        headerClass?: string;
        rowClass?: string;
        headerStyle?: React.CSSProperties;
        rowStyle?: React.CSSProperties;
    }
}

type Props<T> = {
    data: T[];
    loading?: boolean;

    page: number;
    totalPages: number;
    limit: number;
    search: string;

    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
    onSearchChange: (value: string) => void;

    cardElement: (item: T, index: number) => React.ReactNode;
    children?: React.ReactNode;
    className?: string;
};

const LIMIT_OPTIONS = [5, 10, 20, 50, 100];

export default function PaginatedCard<T>({
                                             data,
                                             loading = false,
                                             page,
                                             totalPages,
                                             limit,
                                             search,
                                             onPageChange,
                                             onLimitChange,
                                             onSearchChange,
                                             cardElement,
                                             children,
                                             className,
                                         }: Readonly<Props<T>>) {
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
    const rowStart = (page - 1) * limit + 1;
    const rowEnd = Math.min(page * limit, (totalPages - 1) * limit + data.length);
    const totalRows = (totalPages - 1) * limit + data.length;

    return (
        <div className={`flex flex-col border rounded-lg bg-white ${className}`}>
            {/* Header */}
            <div className="flex flex-1 justify-between gap-3 p-4 border-b">
                <div>{children}</div>
                <input
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="border rounded px-3 py-2 w-1/2 text-sm"
                />
            </div>

            {/* Card Grid */}
            <div className="p-4">
                {loading ? (
                    <div className="flex justify-center items-center py-12 text-gray-500 text-sm">
                        Loading...
                    </div>
                ) : data.length === 0 ? (
                    <div className="flex justify-center items-center py-12 text-gray-500 text-sm">
                        No data available
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-3">
                        {data.map((item, index) => (
                            <div
                                key={index}
                                className="border rounded-lg bg-white shadow-sm overflow-hidden"
                            >
                                {cardElement(item, index)}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="flex flex-col gap-3 p-4 border-t">
                {/* Page info + limit */}
                <div className="flex justify-between items-center">
                    <div className="text-xs text-gray-500 flex gap-2">
                        <span>
                            Page <span className="font-medium text-gray-700">{page}</span> / {totalPages}
                        </span>
                        <span>|</span>
                        <span>
                            <span className="font-medium text-gray-700">{rowStart}–{rowEnd}</span> of{" "}
                            <span className="font-medium text-gray-700">{totalRows}</span>
                        </span>
                    </div>

                    <select
                        value={limit}
                        onChange={(e) => onLimitChange(Number(e.target.value))}
                        className="border rounded px-2 py-1 text-xs"
                    >
                        {LIMIT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                                {opt}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Pagination buttons */}
                <div className="flex justify-center items-center gap-1">
                    <button
                        disabled={page === 1}
                        onClick={() => onPageChange(page - 1)}
                        className="px-2 py-1 border rounded disabled:opacity-40"
                    >
                        <ChevronLeft size={16} />
                    </button>

                    {pages.map((p, i) =>
                        p === "..." ? (
                            <span key={i} className="px-2 text-sm">...</span>
                        ) : (
                            <button
                                key={p}
                                onClick={() => onPageChange(p)}
                                className={`px-3 py-1 border rounded text-sm ${
                                    p === page ? "bg-blue-500 text-white" : "hover:bg-gray-100"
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
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}