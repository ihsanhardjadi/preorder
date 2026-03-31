import { dbCustomer } from "@/db/pouch";
import { customerSchema, type Customer } from "@/schemas/customer.schema";
import { paginate } from "@/utils/paginated.ts";

interface ListOptions {
    page?: number;
    limit?: number;
    search?: string;
}

export const CustomerRepo = {
    async create(customer: Customer) {
        const doc = { ...customer };
        return dbCustomer.put(doc);
    },

    async update(customer: Customer) {
        const doc = { ...customer};
        return dbCustomer.put(doc);
    },

    async delete({ _id, _rev }: Customer) {
        return dbCustomer.put(
            { _id: _id, _rev: _rev, _deleted: true, deleted_at: new Date().toISOString() },
        )
    },

    async list(options: ListOptions = {}) {
        const {
            page = 1,
            limit = 10,
            search = ""
        } = options;

        const result = await dbCustomer.find({
            selector: {
                type: "customer",
                deleted_at: null
            }
        });

        let customers = result.docs as unknown as Customer[];

        if (search.trim()) {
            const q = search.toLowerCase();

            customers = customers.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.email.toLowerCase().includes(q) ||
                c.phone.toLowerCase().includes(q) ||
                c.address.toLowerCase().includes(q)
            );
        }

        return paginate(customers, page, limit);
    }
};
