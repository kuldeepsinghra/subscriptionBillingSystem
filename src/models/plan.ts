import { pool } from "../database/connection";
import { Plan} from "../types";
export default class PlanModel {
    static async findById(id:number): Promise<Plan | null> {
    const result = await pool.query('select * from Plans where id = $1', [id]);
    return result.rows[0] || null;
    }
};