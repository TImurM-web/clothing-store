import Image from "next/image";
import Header from "@/components/Header";
import Category from "@/components/Category";
import {getProducts} from "@/lib/products";
import ProductsItem from "@/components/ProductsItem";
import product from "@/components/Product";
import Sort from "@/components/Sort";
import Footer from "@/components/Footer";
export default async function Home({searchParams}) {
  const params = await searchParams
  const products = await getProducts(params);



  return (
    <div>
      <Header/>
        <Category/>
        <ProductsItem products={products}/>
      <Footer/>
    </div>
  );
}
