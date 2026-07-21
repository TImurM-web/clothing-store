import { getProducts } from "@/lib/products";
import ProductsItem from "@/components/ProductsItem";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Category from "@/components/Category";

type Props = {
    searchParams: Promise<{
        sort?: string;
        category?: string;
    }>;
};

export default async function Home({ searchParams }: Props) {
    const params = await searchParams;
    const products = await getProducts(params);

    return (
        <div>
            <Header/>
            <Category/>
            <ProductsItem products={products} />
            <Footer />
        </div>
    );
}