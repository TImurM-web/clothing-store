import ProductView from "@/components/ProductView";
import Image from "next/image";

import {notFound} from "next/navigation";
import {getProductById} from "@/lib/products";
export default async function cardPage({params}){
    const size=  ["S", "M", "L", "XL"]
    const { id } = await params;

    const product = await getProductById(Number(id) )

    if(!product){
        notFound()
    }

    return(
        <ProductView product={product}/>
    )

}

