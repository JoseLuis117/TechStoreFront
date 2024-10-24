import { useEffect, useState } from 'react'

import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { Tag } from 'primereact/tag'


import { ButtonCustomPrime } from '../../../../../components/buttons/ButtonCustomPrime'
import { getSeverity } from '../../severity/Severity'
import { Product } from '../../../../../interfaces/products.interface'
import { ShowProductTemplate } from '../showProductTemplate/ShowProductTemplate'
import { useCart } from '../../../../../hooks/useCart/useCart'

export const LatestProductTemplate = (product: Product) => {
    const [isInCart, setIsInCart] = useState<boolean>(false);
    const [visible, setVisible] = useState<boolean>(false);
    const { addToCart, productIsInCart, products } = useCart()
    const close = () => {
        setVisible(!visible);
    }
    useEffect(() => {
        const isInCart = productIsInCart({ productId: product.id_product })
        setIsInCart(isInCart);
    }, [products])
    return (
        <>
            <Dialog headerClassName='hidden' visible={visible} style={{ maxWidth: '800px', width: '100%' }} onHide={() => { if (!visible) return; setVisible(false); }}>
                <ShowProductTemplate product={product} close={close} />
            </Dialog>


            <div className="border border-solid border-gray-200 border-round m-2 text-center py-5 px-3 h-full flex flex-col justify-between">
                <div className="mb-3">
                    <img src={`${product.prod_url_images[0]}`} alt={product.prod_name} className="max-h-[180px] w-32 shadow-2" />
                </div>
                <div>
                    <h4 className="mb-1">{product.prod_name}</h4>
                    <h6 className="mt-0 mb-3">
                        {product.prod_price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD
                    </h6>
                    <Tag value={product.productStatus.name} severity={getSeverity(product)}></Tag>
                    <div className="mt-5 flex flex-wrap gap-2 justify-center">
                        <ButtonCustomPrime icon="pi pi-search" typeButton='NORMAL' className='rounded-full' onClick={() => setVisible(true)} />

                        <Button icon="pi pi-shopping-cart" className="p-button-success p-button-rounded"
                            disabled={product.productStatus.name === 'Out of stock' || isInCart}
                            onClick={(e) => addToCart(e, { ...product, totalInCart: 1 })} />
                    </div>
                </div>
            </div>
        </>
    )
}
