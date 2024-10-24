import { CarruselItemProps } from "../interfaces/Carrusel.interface";

export const carruselData: CarruselItemProps[] = [
    {
        id: 100, // Keeping the id you had
        description: 'The best products in your hands', // Mapped from the subtitle
        title: 'The best shopping experience', // Mapped from title
        img: 'img/control.png', // Mapped from imgPath
        overlayImg: 'https://www.electronicauniversal.com.mx/wp-content/uploads/2019/07/blue-geometric-wallpaper-8.jpg' // Mapped from background
    },
    {
        id: 200,
        description: 'The best price on the market',
        title: 'Quality products',
        img: 'img/audifonos.png',
        overlayImg: 'https://wallpaper-mania.com/wp-content/uploads/2018/09/High_resolution_wallpaper_background_ID_77700443051.jpg'
    },
    {
        id: 300, // Newly generated id for consistency
        description: 'The best exclusive products',
        title: 'Your smart purchase',
        img: 'img/xbox.png',
        overlayImg: 'https://4kwallpapers.com/images/wallpapers/stars-galaxy-3840x2160-10307.jpg'
    },
    {
        id: 400, // Newly generated id
        description: 'Essentials for studying',
        title: 'The best for your classes',
        img: 'img/laptop.png',
        overlayImg: 'https://png.pngtree.com/background/20231117/original/pngtree-cutting-edge-3d-abstract-background-in-striking-shades-of-red-picture-image_6297901.jpg'
    }
];
