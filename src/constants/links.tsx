import { FaInstagram, FaTiktok, FaWhatsapp, FaBoxOpen, FaCartShopping } from "react-icons/fa6";

export const navbarLinks = [
    {
        id: 1,
        title: 'Inicio',
        href: '/',
    },
    {
        id: 2,
        title: 'Juegos PS5',
        href: '/monedas',
    },
    {
        id: 3,
        title: 'Juegos PS4',
        href: '/futchampions',
    },
    {
        id: 4,
        title: 'Membresias',
        href: '/divisionrivals',
    },
];

export const socialLinks = [

    {
        id: 1,
        title: 'Instagram',
        href: 'https://www.instagram.com/eltiocoins/',
        icon: <FaInstagram />,
    },
    {
        id: 2,
        title: 'WhatsApp',
        href: 'https://goo.su/R4SXY7',
        icon: <FaWhatsapp />,
    },
    {
        id: 3,
        title: 'Tiktok',
        href: 'https://www.tiktok.com/@eltiocoins',
        icon: <FaTiktok />,
    },
];

export const dashboardLinks = [
    {
        id: 1,
        title: 'Productos',
        href: '/dashboard/productos',
        icon: <FaBoxOpen size={25} />,
    },
    {
        id: 2,
        title: 'Ordenes',
        href: '/dashboard/ordenes',
        icon: <FaCartShopping size={25} />,
    },
]