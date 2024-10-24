import { useEffect } from 'react';
import { Product } from '../../../../../interfaces/products.interface';
import { FeatureProductsItemProps } from '../../../interfaces/FeatureProducts.interface'

export const FeatureProductsItem = ({ product }: { product: Product }) => {
    /* const { id, category, image, name } = product; */
    const { id_product, prod_category ,prod_url_images, prod_name } = product;

    return (
        <div
            key={id_product}
            className={`featureProducts
                ${prod_category === 'Destacado' ? 'md:row-start-1 md:row-end-3 sm:col-start-1 sm:col-end-3  sm:pr-4 ' : 'sm:pr-4'} 
                flex gap-6 items-end border border-solid border-gray-200 cursor-pointer justify-between flex-col p-4`}
            data-testid="featureProduct"
            onClick={()=>window.location.href=`product/${product.id_product}`}
            >
            <div className='flex flex-col gap-3'>
                <p className='text-[var(--primary-color)] text-end'>{prod_category}</p>
                <h2 className={`${prod_category === 'Destacado' ? 'sm:text-3xl' : 'sm:text-4xl md:text-xl'} font-normal `}>{prod_name}</h2>
            </div>
            <img src={prod_url_images[0]} alt={prod_name} className={`${prod_category === 'Destacado' ? 'max-w-[300px] max-h-[350px]' : 'md:max-w-[150px] md:max-h-[150px] max-w-[400px]'} w-full featureProducts__img`} />
        </div>
    )
}
