
import { FaInstagram, FaPlay } from "react-icons/fa6";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

// Mock data for publications - Replace with real data or API later
const publications = [
    {
        id: 1,
        type: "instagram",
        image: "/img/publicaciones/fifa.png", // Using existing image as placeholder
        link: "https://www.instagram.com/p/DNy2B3GXgNr/",
        likes: "612",
        comments: "12",
    },
    {
        id: 2,
        type: "video",
        image: "/img/publicaciones/zekaka.png", // Using existing image as placeholder
        link: "https://www.instagram.com/p/DObqwJUj6--/",
        views: "34k",
        duration: "1:30",
    },
    {
        id: 3,
        type: "instagram",
        image: "/img/publicaciones/mono.png", // Using existing image as placeholder
        link: "https://www.instagram.com/p/DO2G9f8DM0u/",
        likes: "5",
        comments: "0",
    },
];

export const Publicaciones = () => {
    useEffect(() => {
        Aos.init({ duration: 800, once: true });
    }, []);

    return (
        <section className="py-20 px-4 relative overflow-hidden bg-gaming-dark">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gaming-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-12" data-aos="fade-up">
                    <span className="text-gaming-primary font-bold tracking-widest text-sm uppercase mb-3 block">Social Media</span>
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4 font-orbitron">
                        Nuestras <span className="text-gaming-primary">Publicaciones</span>
                    </h2>
                    <div className="h-1 w-20 bg-gaming-primary mx-auto rounded-full"></div>
                    <p className="text-zinc-400 mt-4 max-w-2xl mx-auto font-rajdhani">
                        Síguenos en Instagram y no te pierdas nuestras últimas novedades, sorteos y contenido exclusivo.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {publications.map((item, index) => (
                        <a
                            key={item.id}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative block aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900/50 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(112,244,104,0.15)] hover:border-gaming-primary/50"
                            data-aos="fade-up"
                            data-aos-delay={index * 150}
                        >
                            {/* Image Background */}
                            <img
                                src={item.image}
                                alt="Publicación"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                            {/* Content Overlay */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6">
                                {/* Icon Badge */}
                                <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:bg-gaming-primary group-hover:text-black transition-all">
                                    {item.type === 'instagram' ? <FaInstagram size={18} /> : <FaPlay size={16} className="ml-1" />}
                                </div>

                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-white font-bold text-lg mb-1 font-orbitron">
                                        {item.type === 'instagram' ? 'Síguenos en Instagram' : 'Ver Video Nuevo'}
                                    </h3>
                                    <p className="text-zinc-300 text-sm mb-3 line-clamp-2">
                                        {item.type === 'instagram'
                                            ? 'Descubre las mejores ofertas y novedades en nuestra comunidad.'
                                            : 'Mira nuestro último contenido exclusivo para gamers.'}
                                    </p>

                                    <div className="flex items-center gap-4 text-xs font-bold text-gaming-primary uppercase tracking-wider">
                                        {item.type === 'instagram' ? (
                                            <>
                                                <span>{item.likes} Likes</span>
                                                <span className="w-1 h-1 bg-white/30 rounded-full"></span>
                                                <span>{item.comments} Comentarios</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>{item.views} Vistas</span>
                                                <span className="w-1 h-1 bg-white/30 rounded-full"></span>
                                                <span>{item.duration}</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="mt-12 text-center" data-aos="fade-up" data-aos-delay="400">
                    <a
                        href="https://www.instagram.com/eltiocoinstore"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-transparent border border-gaming-primary text-gaming-primary hover:bg-gaming-primary hover:text-black font-bold py-3 px-8 rounded-full transition-all duration-300 font-orbitron uppercase tracking-wider group"
                    >
                        <FaInstagram size={20} className="group-hover:scale-110 transition-transform" />
                        Ver más en Instagram
                    </a>
                </div>
            </div>
        </section>
    );
};
