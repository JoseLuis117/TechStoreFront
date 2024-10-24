import { Button } from 'primereact/button';

export const Footer = () => {
    const categories = [
        { name: 'Consoles', href: '/categories/consolas' },
        { name: 'Video Games', href: '/categories/videojuegos' },
        { name: 'Accessories', href: '/categories/accesorios' },
        { name: 'Collectibles', href: '/categories/coleccionables' },
        { name: 'PC Gaming', href: '/categories/pc-gaming' },
    ];

    const filters = [
        { name: 'Price: Low to High', href: '/filters/precio-asc' },
        { name: 'Price: High to Low', href: '/filters/precio-desc' },
        { name: 'Relevance', href: '/filters/relevancia' },
        { name: 'Best Rated', href: '/filters/top-rated' },
        { name: 'New Arrivals', href: '/filters/new-arrivals' },
    ];

    return (
        <div className="relative w-full h-auto min-h-[300px] bg-cover bg-center bg-[url('https://www.shutterstock.com/image-vector/makeup-beauty-doodle-set-hand-260nw-2473125127.jpg')]">
            {/* Translucent blue background */}
            <div className="absolute inset-0 bg-blue-600 opacity-90"></div>

            {/* Content container */}
            <div className="relative z-10 w-full lg:max-w-[70%] mx-auto p-6 flex flex-col lg:flex-row justify-between items-center gap-10 text-white">

                {/* Contact information section */}
                <div>
                    <p>&copy; TechStore all rights reserved</p>
                </div>
                <div className="flex flex-col gap-4 text-center lg:text-left">

                    <p>Have questions? Call us 24/7</p>
                    <p className="text-xl font-semibold">+52 5569382066</p>
                    <p className="text-sm">17 Princess Road, London, Greater London NW1 8JR, UK</p>
                    <Button label='View Location' severity='warning' className='text-white font-bold' />
                </div>

                {/* Categories and Filters section */}
                <div className="flex gap-10">
                    {/* Categories */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-lg font-semibold">Categories</h4>
                        <div className="flex flex-col gap-2">
                            {categories.map((category, index) => (
                                <a key={index} href={category.href} className="hover:underline text-white">
                                    {category.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-lg font-semibold">Filters</h4>
                        <div className="flex flex-col gap-2">
                            {filters.map((filter, index) => (
                                <a key={index} href={filter.href} className="hover:underline text-white">
                                    {filter.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
