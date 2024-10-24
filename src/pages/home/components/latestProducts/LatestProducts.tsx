import { Carousel } from "primereact/carousel";

import { LatestProductTemplate } from "./latestProductTemplate/LatestProductTemplate";


import { responsiveOptions } from "../../interfaces/CarruselResponsiveOptions";
import { useOnScreen } from "../../../../hooks/useAnimationObserver/AnimationObserver";
import { Product } from "../../../../interfaces/products.interface";



export const LatestProducts = ({ products }: { products: Product[] }) => {
    const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 1 });

    return (
        <div className={`w-full mx-auto xl:max-w-[70%] mb-24 ${isVisible ? 'animate-translate-r-c' : ''}`}>
            <h2 className="text-4xl font-normal text-center lg:text-start my-16" ref={ref}>Latest Products</h2>
            <Carousel
                value={products}
                numVisible={4}
                numScroll={3}
                responsiveOptions={responsiveOptions}
                className="custom-carousel"
                circular
                autoplayInterval={3000} itemTemplate={LatestProductTemplate}
            />
        </div>
    )
}
