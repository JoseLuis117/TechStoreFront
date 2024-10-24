import { useContext } from "react"
import { CarruselContext } from "../../Home"
import { carruselData } from "../../mock/mockCarruselData";
import { CarruselItem } from "../carruselItem/CarruselItem";

export const CarruselContainer = () => {
    const { actualId } = useContext(CarruselContext)!;
    return (
        <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${actualId * 100}vw)` }} data-testid="carrusel">
                {carruselData.map(data => (
                    <CarruselItem props={data} key={data.id} />
                ))}
            </div>
        </div>
    )
}
