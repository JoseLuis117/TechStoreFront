import { CarouselResponsiveOption } from "primereact/carousel";

export const responsiveOptions: CarouselResponsiveOption[] = [
    {
        breakpoint: '1400px',
        numVisible: 3,
        numScroll: 1,
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '900px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
];