import { z } from "zod";

export const OrderItemSchema = z.object({
    productId: z.string(),
    name: z.string(),
    qty: z.number().min(1),
    price: z.number().min(0)
});

export const OrderSchema = z.object({
    _id: z.string(),
    type: z.literal("order"),
    customerName: z.string().min(1),
    items: z.array(OrderItemSchema).min(1),
    total: z.number().min(0),
    status: z.enum(["pending", "completed", "cancelled"]),
    createdAt: z.string()
});

export type Order = z.infer<typeof OrderSchema>;
