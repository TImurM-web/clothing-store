import { pool } from "@/lib/db";

export async function getCart(productId){
    const query = 'SELECT * FROM products WHERE id = $1'
    const result = await pool.query(query, [productId]);

    return result.rows;
}