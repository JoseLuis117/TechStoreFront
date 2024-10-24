import { Rating } from "primereact/rating"
import { ButtonCustomPrime } from "../../../../../components/buttons/ButtonCustomPrime"
import { Product } from "../../../../../interfaces/products.interface"
import { getSeverity } from "../../severity/Severity"
import { Tag } from "primereact/tag"
import { useCart } from "../../../../../hooks/useCart/useCart"
import { useEffect, useState } from "react"

export const ShowProductTemplate = ({ product, close }: { product: Product, close: () => void }) => {
    const [isInCart, setIsInCart] = useState<boolean>(false);

    const { addToCart, productIsInCart, products } = useCart()

    useEffect(() => {
        const isInCart = productIsInCart({ productId: product.id_product })
        setIsInCart(isInCart);
    }, [products])
    return (
        <>
            <div className="col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-3 p-2" key={product.id_product}>
                <div className="flex p-4 gap-8">
                    <div>
                        <img className="max-w-[190px] rounded-md" src={`/public/${product.prod_url_images[0]}`} alt={product.prod_name} />
                    </div>
                    <div className="flex flex-col gap-4">
                        <h2 className="font-normal text-2xl">{product.prod_name}</h2>
                        <div className="flex items-center gap-2">
                            <i className="pi pi-tag"></i>
                            <span className="font-semibold">{product.prod_category}</span>
                        </div>
                        <p className="font-normal">{product.prod_description}</p>
                        <div className="flex justify-between">
                            <span className="text-2xl font-semibold">{product.prod_price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD</span>
                            <Rating value={product.prod_rating} readOnly cancel={false}></Rating>
                        </div>
                        <div className="flex justify-between">
                            <p className="font-normal">In stock: {product.prod_quantity}</p>
                            <Tag value={product.productStatus.name} severity={getSeverity(product)}></Tag>
                        </div>
                        <div className="flex justify-between">
                            {/* <Button onClick={close} label="Cerrar" severity="danger" outlined/> */}
                            <ButtonCustomPrime typeButton="OUTLINED" onClick={close} text="Close" severity="danger" />
                            <ButtonCustomPrime
                            typeButton="NORMAL"
                            disabled={product.productStatus.name === 'Out of stock' || isInCart} 
                            onClick={(e)=>addToCart(e, {...product, totalInCart:1})} text="Add to cart" />
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}
