import { CustomerRepo } from "@/repositories/customer.repo.ts";
import { customerSchema, type Customer } from "@/schemas/customer.schema";
import { ObjectId } from "bson";
import {id} from "zod/locales";

export const CustomerService = {
    async saveCustomer(input: Partial<Customer>) {
        console.log(input);
        const id = new ObjectId().toHexString();
        const customer: Customer = customerSchema.parse({
            _id: id,
            type: "customer",
            created_at: new Date().toISOString(),
            created_by: "admin",
            name: input.name,
            address: input.address,
            phone: input.phone,
            email: input.email,
        });

        return CustomerRepo.create(customer);
    },

    async updateCustomer(input: Partial<Customer>) {
        const customer: Customer = customerSchema.parse({
            _id: input._id,
            _rev: input._rev,
            name: input.name,
            address: input.address,
            phone: input.phone,
            email: input.email,
            type: "customer",
            updated_at: new Date().toISOString(),
            updated_by: "admin"
        });

        return CustomerRepo.update(customer);
    },

    async deleteCustomer(input: Partial<Customer>) {
        const customer: Customer = customerSchema.parse({
            ...input,
        });
        return CustomerRepo.delete(customer);
    },

    async listCustomers(params: { page: number; limit: number; search?: string }) {
        return CustomerRepo.list(params);
    },
};
