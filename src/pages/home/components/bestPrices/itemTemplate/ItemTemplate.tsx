import { Rating } from "primereact/rating";
import { Tag } from "primereact/tag";
import { useEffect, useState } from "react";

import { Product } from "../../../../../interfaces/products.interface";
import { useCart } from "../../../../../hooks/useCart/useCart";

import { ButtonCustomPrime } from "../../../../../components/buttons/ButtonCustomPrime";
import { getSeverity } from "../../severity/Severity";

import "./itemtemplate.styles.css";

export const ItemTemplate = ({ product }: { product: Product }) => {
    const { addToCart, productIsInCart, products } = useCart()
    
    const [isInCart, setIsInCart] = useState<boolean>(false);
    useEffect(() => {
        const isInCart = productIsInCart({ productId: product.id_product })
        setIsInCart(isInCart);
    }, [products])

    return (
        <div className="grid col-12">
            <div className="flex flex-col xl:flex-row xl:items-start p-4 gap-4">
                <img className="max-w-[120px] max-h-[140px] w-full h-full shadow-2 block xl:block mx-auto border-round max" src={`${product.prod_url_images[0]}`} alt={product.prod_name} />
                <div className="flex flex-column lg:flex-row justify-between align-items-center xl:align-items-start lg:flex-1 gap-4">
                    <div className="flex flex-col items-center lg:items-start gap-3">
                        <div className="flex flex-col gap-1">
                            <div className="text-2xl font-bold">{product.prod_name}</div>
                            <div className="">{product.prod_description}</div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Rating value={product.prod_rating} readOnly cancel={false}></Rating>
                            <span className="flex items-center gap-2">
                                <i className="pi pi-tag product-category-icon"></i>
                                <span className="font-semibold">{product.prod_category}</span>
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-row lg:flex-col items-center lg:items-end gap-4 lg:gap-2">
                        <span className="text-2xl font-semibold">{product.prod_price.toLocaleString('en-US',{currency:'USD', style:'currency'})} USD</span>
                        <ButtonCustomPrime
                            typeButton="NORMAL"
                            icon="pi pi-shopping-cart"
                            text="Add to Cart"
                            disabled={product.productStatus.name === 'Out of stock' || isInCart}
                            onClick={(e) => addToCart(e, { ...product, totalInCart: 1 })}
                        />
                        <Tag value={product.productStatus.name} severity={getSeverity(product)}></Tag>
                    </div>
                </div>
            </div>
        </div>
    );
}
