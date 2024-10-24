import { MenuItem } from "primereact/menuitem";

export const items: MenuItem[] = [
    {
        label: 'Home',
        url: '/'
    },
    {
        label: 'Televisions',
        url: '/products/televisions'
    },
    {
        label: 'Computers',
        url: '/products/computers'
    },
    {
        label: 'Audio',
        url: '/products/audio'
    },
    {
        label: 'Mobile Phones',
        url: '/products/mobile-phones'
    },
    {
        label: 'More Items',
        items: [
            {
                label: 'Cameras',
                url: '/products/cameras'
            },
            {
                label: 'Video Game Consoles',
                url: '/products/consoles'
            },
            {
                label: 'Smart Appliances',
                url: '/products/smart-appliances'
            },
            {
                label: 'Accessories',
                url: '/products/accessories'
            }
        ]
    }
];
