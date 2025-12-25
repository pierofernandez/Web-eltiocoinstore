import { FaQuoteRight } from "react-icons/fa";
import { MdStar } from "react-icons/md";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const reviews = [
  {
    title: "Monedas",
    text: "Muy felxibles, elegí casualmente PS5. Al comprar, lo cambiaron instantáneamente a Xbox, la consola correcta, y la entrega fue rápida.",
    stars: 5,
    user: "AlexGamer",
    initial: "A"
  },
  {
    title: "Fut Champions",
    text: "Elegí que me hicieran rango 1 y lo cumplieron en poco tiempo, agradezco su trató y puntualidad, me parece increíble recomiendo eltiocoins al 100%.",
    stars: 5,
    user: "FifaPro23",
    initial: "F"
  },
  {
    title: "Compras",
    text: "Me parece una pagina fácil de usar y comprar a comparación de otras paginas muy bien optimizada y fluida además de su chatbot que te ayuda un montón para comprar.",
    stars: 5,
    user: "JuanDavid",
    initial: "J"
  },
];

export const Reviews = () => {
  useEffect(() => {
    Aos.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="w-full py-20 px-4 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gaming-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-gaming-primary font-bold tracking-widest text-sm uppercase mb-4 block">Testimonios</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 text-white font-orbitron">
            Lo que dicen <span className="text-gaming-primary">nuestros clientes</span>
          </h2>
          <div className="h-1 w-24 bg-gaming-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="relative group p-8 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-gaming-primary/50 transition-all duration-300 hover:transform hover:-translate-y-2 backdrop-blur-sm"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-zinc-800 group-hover:text-gaming-primary/20 transition-colors duration-300">
                <FaQuoteRight size={40} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <MdStar
                    key={i}
                    className={`text-lg ${i < review.stars ? "text-yellow-400" : "text-gray-600"}`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-zinc-300 leading-relaxed mb-8 relative z-10 min-h-[100px]">
                "{review.text}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 mt-auto border-t border-white/5 pt-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gaming-primary to-gaming-secondary flex items-center justify-center font-bold text-black font-orbitron text-xl">
                  {review.initial}
                </div>
                <div>
                  <h4 className="font-bold text-white font-orbitron">{review.user}</h4>
                  <p className="text-sm text-gaming-primary">{review.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;