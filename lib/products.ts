import {pool} from "@/lib/db";
type SearchParams = {
    sort?: string;
    category?: string;
};
export async function getProducts (searchParams:SearchParams) {
    type Sort =
        | "popular"
        | "new"
        | "old"
        | "price_asc"
        | "price_desc";

    const sortMap:Record<Sort, string> = {
        popular: "id DESC",
        new: "created_at DESC",
        old: "created_at ASC",
        price_asc: "price ASC",
        price_desc: "price DESC",
    };



    const sort = searchParams.sort
    const orderBy = sortMap[sort] ?? sortMap["popular"];

    const category = searchParams.category ;

    let query = `
    SELECT *
    FROM products
  `;

    const values = []
    if(category && category !== "all" ){

        query += ` WHERE category = $1`;
        values.push(category)
    }

        query += ` ORDER BY ${orderBy}`;


    console.log(`СОРТ ------ ${sort}`);
    console.log(`КАТЕГОРИЯ ------ ${category}`);
    const res = await pool.query(query, values)


    console.log(`${query} ${values}`)
    return res.rows;




}

export async function getProductById(id:number) {
    const result = await pool.query(
        `SELECT * FROM products WHERE id = $1`,[id]
    );

    return result.rows[0];
}
