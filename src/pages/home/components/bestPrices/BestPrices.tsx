import { DataScroller } from 'primereact/datascroller';
import { ItemTemplate } from "./itemTemplate/ItemTemplate";
import { useOnScreen } from "../../../../hooks/useAnimationObserver/AnimationObserver";
import { Product } from '../../../../interfaces/products.interface';

export const BestPrices = ({ products }: { products: Product[] }) => {
    const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 1 });
    return (
        <div className={`max-w-[95%] mx-auto md:max-w-[70%] mb-20 space-y-10 ${isVisible ? 'animate-translate-b-c' : ''}`}>
            <h2 className="text-4xl" ref={ref}>Our Best Prices</h2>
            {/* <DataScroller >
                {products.map(prod=>(
                    <div key={prod.id}>
                        <p>{prod.category}</p>
                    </div>
                ))}
            </DataScroller> */}
            <div className='w-full bg-[var(--surface-d)] p-4'>
                <p className='text-center'>Scroll to see more products</p>
            </div>
            <div className='max-h-[400px] overflow-y-scroll'>

                {products.map(product => (
                    <ItemTemplate key={product.id_product} product={product} />
                ))}
            </div >
        </div>
    )
}
