import { z } from "zod";

export const customerSchema = z.object({
    _id: z.string(),
    _rev: z.string().optional(),
    type: z.literal("customer"),
    name: z.string(),
    email: z.string(),
    phone: z.string(),
    address: z.string(),
    created_at: z.iso.datetime().nullable().optional(),
    deleted_at: z.iso.datetime().nullable().optional(),
    created_by: z.string().nullable().optional(),
    updated_by: z.string().nullable().optional(),
}) ;

export type Customer = z.infer<typeof customerSchema>