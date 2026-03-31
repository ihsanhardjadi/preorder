import {db, dbCustomer} from "@/db/pouch";

export async function initializeDatabase() {
    try {
        await db.createIndex({
            index: {
                fields: ['type', 'deleted_at']
            }
        });

        await dbCustomer.createIndex({
            index: {
                fields: ['type', 'deleted_at']
            }
        })
    } catch (e) {
        console.error(e);
    }
}