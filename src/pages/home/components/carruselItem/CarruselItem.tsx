import { useContext } from 'react'

import { Button } from 'primereact/button';
import { IoArrowBackCircleOutline, IoArrowForwardCircleOutline } from 'react-icons/io5';

import { CarruselContext } from '../../Home';
import { CarruselItemProps } from '../../interfaces/Carrusel.interface';

import "./Carrusel.styles.css";

export const CarruselItem = ({ props }: { props: CarruselItemProps }) => {
    const { description, img, overlayImg, title, id } = props;
    const { change } = useContext(CarruselContext)!;
    return (
        <div key={id} className="carruselContainer">
            {/* Button prev overlay */}
            <button onClick={() => change('prev')} className="carruselContainer__button-next" data-testid="prevCarruselButton">
                <IoArrowBackCircleOutline className="carruselContainer__button-icon" />
            </button>

            {/* Data container */}
            <div className="carruselContainer__content">
                <div className="carruselContainer__content-info">
                    <p className="carruselContainer__content-paragraph animate-translate-t-c">{description}</p>
                    <h2 className="lg:text-8xl md:text-5xl text-center sm:text-start text-4xl animate-translate-l-c max-w-[800px]">{title}</h2>
                    <Button label="Comprar ahora" severity="warning" className="max-w-[400px] w-full animate-translate-b-c font-bold" />
                </div>
                {/* Product img */}
                <div className='max-h-[400px] flex'>
                    <img src={img} alt={img} className="w-full h-full max-w-[500px] max-h-[400px] animate-translate-r-c" />
                </div>
            </div>

            {/* Overlay/background */}
            <img src={overlayImg} alt="bg" className="absolute w-full h-full" />

            {/* Button next overlay */}
            <button onClick={() => change('next')} className="absolute top-1/2 right-5 z-50 bg-transparent border-none" data-testid="nextCarruselButton">
                <IoArrowForwardCircleOutline className="text-4xl text-white cursor-pointer z-50 rounded-full hover:text-black hover:bg-white hover:opacity-70 transition-all" />
            </button>
        </div>
    )
}
