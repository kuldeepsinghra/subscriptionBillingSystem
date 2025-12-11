import { pool } from "../database/connection";
import { User} from "../types";
export default class UserModel {
    static async findById(id:number): Promise<User | null> {
    const result = await pool.query('select * from Users where id = $1', [id]);
    return result.rows[0] || null;
    }
};