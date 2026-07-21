'use client'
import React from "react";
import Product from "./Product";
import {useRouter} from "next/navigation";

function ProductsItem({products}){
    const router = useRouter()
    if (!products || products.length === 0) {
        return (

        <div className="notFoundProduct">
            <p>Товары не найдены</p>
            <button className="removeFilters" onClick={()=>{router.push('/')}}>Сбросить фильтры</button>
        </div>
        )


    }
         return(
        <section className="products">



            {products.map(product => (
                <Product key={product.id} product={product} />
            ))}
        </section>
    )
}

export default ProductsItem