"use client"
import React from 'react';
import Image from "next/image";
import Link from "next/link"
import {useCartStore} from "@/store/cartStore";

function Product ({product}){

    const test = useCartStore(state => state.items)
    const addCart = useCartStore((state) => state.addCart);
const productID = product.id

    //const addProduct = useCartStore((state) => state.addToCart);


    return(
<>
    <article className="product-card">

            <Link className="product-card__link" href={`/product/${product.id}`}>
            <div className="product-card__image">

                <Image
                    src={`/img/product/imageProduct${product.id}.png`}
                    alt="рубашка"
                    fill
                />
            </div>


            <div className="product-card_content">

                    <div className="product-card__title">{product.title}</div>
                    <div className="product-card__description">{product.description}</div>
                    <div className="product-card__price">{product.price} &#8381;</div>

            </div>
        </Link>
            <button className="product-card__button" onClick={()=>{ addCart(productID)}} >Добавить</button>


        </article>
</>

    )
}

export default Product