import { pool } from "../database/connection";
import { Subscription } from "../types";
export default class SubscriptionModel {
    static async findById(userId:number): Promise<Subscription | null> {
    const result = await pool.query('select * from Subscriptions where user_id = $1 And is_active = true', [userId]);
    return result.rows[0] || null;
    }
};