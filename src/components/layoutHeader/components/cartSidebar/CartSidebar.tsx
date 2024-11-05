import { Sidebar } from 'primereact/sidebar'
import { useContext } from 'react'
import { cartContext } from '../../../../contexts/cartContext'
import { ButtonCustomPrime } from '../../../buttons/ButtonCustomPrime';
import { Rating } from 'primereact/rating';
import { useCart } from '../../../../hooks/useCart/useCart';
import { useNavigate } from 'react-router-dom';


export const CartSidebar = () => {
    const { visibleRight, setVisibleRight } = useContext(cartContext)!;
    const { deleteProduct, products, incremenetOrDecrementQuantity, subTotal } = useCart();
    const navigate = useNavigate();
    const buy = () => {
        navigate("/user/buy");
    }
    return (
        <Sidebar header="Shopping Cart" visible={visibleRight} position="right" onHide={() => setVisibleRight(false)} className='w-[500px]'>
            <hr />
            <div className='flex flex-col gap-12 mt-8'>
                {products.map(product => (
                    <div key={product.id_product} className='flex flex-col xs:flex-row items-center xs:items-start gap-6 border-x-0 border-t-0 border-b border-solid border-[var(--surface-d)] pb-6'>
                        <img src={`/public/${product.prod_url_images[0]}`} alt={product.prod_name} className='max-w-[110px]' />
                        <div className='flex flex-col gap-4 w-full'>
                            <div className='flex justify-between'>
                                <h4>{product.prod_name}</h4>
                                <span className="flex items-center gap-2">
                                    <ButtonCustomPrime onClick={() => deleteProduct(product.id_product)} icon='pi pi-trash' className="font-semibold" typeButton='OUTLINED' text='Delete' severity='danger' />
                                </span>
                            </div>

                            <div className='flex justify-between'>
                                <span>Price: {product.prod_price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD</span>
                                <span>Available: {product.prod_quantity}</span>
                            </div>
                            <Rating value={product.prod_rating} cancel={false}></Rating>

                            <div className='flex justify-between items-center'>
                                <div className='flex '>
                                    <ButtonCustomPrime
                                        typeButton='NORMAL'
                                        text='-'
                                        className='min-w-[35px] h-[40px] rounded-br-none rounded-tr-none'
                                        disabled={product.totalInCart === 1}
                                        onClick={() => incremenetOrDecrementQuantity({ productId: product.id_product, incrementOrDecrementBy: -1, productPrice: product.prod_price })}
                                    />
                                    <div className='p-2 h-[40px] flex items-center justify-center border-l-0 border-r-0 border-t border-b border-solid border-[var(--primary-color] w-full'>
                                        <span className='font-lg'>{product.totalInCart}</span>
                                    </div>
                                    <ButtonCustomPrime
                                        typeButton='NORMAL'
                                        text='+'
                                        className='text-center h-[40px] min-w-[35px] rounded-bl-none rounded-tl-none'
                                        disabled={product.totalInCart === product.prod_quantity}
                                        onClick={() => incremenetOrDecrementQuantity({ productId: product.id_product, incrementOrDecrementBy: 1, productPrice: product.prod_price })}
                                    />
                                </div>
                                <span>{(product.prod_price * product.totalInCart).toLocaleString('en-US', { style: 'currency', currency: 'USD' })} USD</span>
                            </div>
                        </div>
                    </div>
                ))}
                <div className='flex justify-between'>
                    <p className='text-2xl'>Total</p>
                    <p className='text-2xl font-semibold'>{subTotal.toLocaleString('es-US', { style: 'currency', currency: 'USD' })} USD</p>
                </div>
                <ButtonCustomPrime typeButton='NORMAL' text="Buy" severity='contrast' onClick={buy} />
            </div>
        </Sidebar>
    )
}
