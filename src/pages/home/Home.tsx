import { createContext } from "react";

import { useCarrusel } from "./hooks/useCarrusel";

import { CarruselContainer } from "./components/carruselContainer/CarruselContainer";
import { FeatureProducts } from "./components/featureProducts/FeatureProducts";
import { LatestProducts } from "./components/latestProducts/LatestProducts";

import { CarruselContextType } from "./interfaces/Carrusel.interface";
import { FullWidthSection } from "./components/fullWidthSection/FullWidthSection";
import { BestPrices } from "./components/bestPrices/BestPrices";
import { Footer } from "./components/footer/Footer";
import { useProducts } from "../../hooks/useProducts/useProducts";

export const CarruselContext = createContext<CarruselContextType | null>(null);

export const Home = () => {
    const { actualId, change } = useCarrusel();
    const { products } = useProducts()

    return (
        <>
            <CarruselContext.Provider value={{ actualId, change }}>
                <CarruselContainer />
            </CarruselContext.Provider>

            <FeatureProducts Products={products.slice(0,5)} />

            <LatestProducts products={products} />
            <FullWidthSection />
            <BestPrices products={products} />
            <Footer />
        </>
    );
};
