import { FeatureProductsItem } from './featureProductsItem/FeatureProductsItem';

import './featureProducts.styles.css';
import { useOnScreen } from '../../../../hooks/useAnimationObserver/AnimationObserver';
import { Product } from '../../../../interfaces/products.interface';
import { ButtonCustomPrime } from '../../../../components/buttons/ButtonCustomPrime';
import { useEffect } from 'react';
export const FeatureProducts = ({ Products }: { Products: Product[] }) => {
    const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.5 });

    return (
        <div
            className={`my-28 max-w-[70%] mx-auto ${isVisible ? "animate-translate-l-c" : ""}`}>
            <h1 className='text-4xl font-semibold my-16' ref={ref}>Feature Products</h1>
            <div className='h-full xl:grid xl:grid-cols-4 xl:gap-4'>
                <div className='w-full flex-col gap-12 h-full xl:col-span-1 p-4 py-10 shadow-lg overflow-hidden hidden xl:flex'>
                    <div className='flex gap-4 flex-col'>
                        <p className='text-[var(--primary-color)] text-end'>Deal of the Day</p>
                        <h2 className='2xl:text-5xl text-4xl font-normal text-end'>Laptop Acer</h2>
                        <ButtonCustomPrime typeButton='OUTLINED' text='View Laptop' onClick={()=>window.location.href=`product/${Products[1].id_product}`}/>
                    </div>
                    <div className='h-full'>
                        <div className='relative h-full'>
                            <div
                                className='bg-lime-600 rounded-full text-white absolute z-50
                                w-[80px] h-[80px] flex justify-center items-center flex-col right-5 top-5'>
                                <p className='font-bold text-sm'>70%</p>
                                <p className='text-sm'>Discount</p>
                            </div>
                            <img src="https://gamelandmexico.com/wp-content/uploads/2024/08/surf1.jpg"
                                className="max-h-[250px] absolute left-[-60px] top-10"
                                alt="lap" />
                        </div>
                    </div>
                </div>
                <div className='lg:col-span-3 grid md:grid-cols-4 md:grid-rows-2 sm:grid-cols-2 grid-cols-1'>
                    {Products.map(product => (
                        <FeatureProductsItem key={product.id_product} product={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}
