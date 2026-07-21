'use client'
import Header from "@/components/Header";
import {useCartStore} from "@/store/cartStore";
import {useEffect} from "react";
import {getProductById} from "@/lib/products";
import Interceptors from "undici-types/interceptors";
import responseError = Interceptors.responseError;
import {useState} from "react";

function Cart() {

    // const items = useCartStore((state) => state.items);
    // const [products, setProducts] = useState([]);
    //
    // useEffect(() => {
    //     async function loadCart() {
    //         const response = await fetch("/api/cart");
    //         const data = await response.json();
    //
    //         setProducts(data);
    //     }
    //
    //     loadCart();
    // }, []);


    const items = useCartStore((state) => state.items);
    return(
    <>
        <Header/>
        <div className="cart">

            <h2>Корзина</h2>
            {
                items.map((val)=>(
                    <>
                    <div className="product-page__title">
                        {val.productId}

                    </div>
                        <div className="product-page__title">
                            {val.quantity}

                        </div>



                    </>
                ))
            }


        </div>
    </>
    )
}


export default Cart