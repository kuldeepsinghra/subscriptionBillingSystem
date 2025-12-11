import { pool } from "../database/connection";
import { UsageRecord } from "../types";
export default class UsageRecordModel {
    static async create(userId: number, action: string, unitsConsumed: number): Promise<UsageRecord | null> {
        const result = await pool.query('insert into UsageRecords(user_id, action , uniits_consumed) values($1, $2, $3) returnbing *', [userId, action, unitsConsumed]);
        return result.rows[0] || null;
    }

    static async getMonthlyUsage(userId: number): Promise<number> {
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
        const result = await pool.query('select sum (uniits_consumed) as total_usage from UsageRecords where user_id = $1 And recorded_at >= $2', [userId, firstDayOfMonth]);
        return result.rows[0].total_usage || 0;
    }
};
