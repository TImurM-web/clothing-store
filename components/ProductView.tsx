import Image from "next/image";
function ProductView({product}:any) {
    console.log(product)
    const sizes = ["S", "M", "L", "XL"];
    return(
        <div className="product-page">
            <div className="product-page__image"><Image
                src={`/img/product/imageProduct${product.id}.png`}
                alt=""
                fill ></Image>
            </div>

            <div className="product-page__info">
                <div className="product-page__title">{product.title}</div>
                <div className="product-page__description">{product.description}</div>
                <div className="product-page__price">{product.price} &#8381;</div>
                <div className="product-page__sizes">
                    <h3>Размер</h3>

                    <div className="product-page__sizes-list">
                        {sizes.map((size) => (
                            <button
                                key={size}
                                className="product-page__size"
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
                <button className="product-page__button">Добавить</button>
            </div>
        </div>
    )
}


export default ProductView