import { BiChevronRight } from "react-icons/bi";
import { Link } from "react-router-dom";
import { socialLinks } from "../../constants/links";
import { useState } from "react";
import { supabase } from "../../supabase/client";
import Marcas from "./Marcas";

export const Footer = () => {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState(""); // Agregado

  const handleSubscribe = async () => {
    if (!email) {
      setMessage("Por favor, ingresa un correo válido.");
      return;
    }

    // Insertando el email en la tabla "promotions"
    const { error } = await supabase
      .from("promotions")
      .insert([{ prom_exclusive: email }]);

    if (error) {
      console.error("Error al suscribirse:", error.message);
      setMessage("Error al suscribirse. Inténtalo de nuevo.");
    } else {
      setMessage("¡Te has suscrito exitosamente!");
      setEmail(""); // Limpiar input después de enviar
    }
  };


  return (
    <>
      <Marcas />
      <footer className="relative bg-[#050505] pt-20 pb-10 overflow-hidden font-rajdhani border-t border-gaming-primary/20">
        {/* Decorative Gradients */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gaming-primary to-transparent opacity-50"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gaming-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gaming-primary/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

            {/* Brand Section */}
            <div className="lg:col-span-4 flex flex-col items-start gap-6">
              <Link to='/' className="group">
                <img src="/img/logotiocoins.webp" alt="logotiocoins" className='max-w-24 drop-shadow-[0_0_15px_rgba(255,215,0,0.3)] group-hover:drop-shadow-[0_0_25px_rgba(255,215,0,0.5)] transition-all duration-300' />
              </Link>
              <p className="text-gray-400 leading-relaxed text-sm max-w-sm">
                Tu destino definitivo para monedas virtuales. Seguridad, rapidez y los mejores precios del mercado gaming.
              </p>
              <div className="flex items-center gap-1 text-gaming-primary font-bold font-orbitron text-sm uppercase tracking-wide bg-gaming-primary/10 px-3 py-1 rounded-sm border border-gaming-primary/20">
                <div className="w-2 h-2 bg-gaming-primary rounded-full animate-pulse"></div>
                Status: Online
              </div>
            </div>

            {/* Links Section 1 */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-bold font-orbitron uppercase tracking-wider mb-6 relative inline-block">
                Explorar
                <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gaming-primary"></span>
              </h3>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/monedas" className="text-gray-400 hover:text-gaming-primary transition-colors flex items-center gap-2 group"><BiChevronRight className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all text-gaming-primary" /> Juegos PS5</Link></li>
                <li><Link to="/futchampions" className="text-gray-400 hover:text-gaming-primary transition-colors flex items-center gap-2 group"><BiChevronRight className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all text-gaming-primary" /> Juegos PS4</Link></li>
                <li><Link to="/divisionrivals" className="text-gray-400 hover:text-gaming-primary transition-colors flex items-center gap-2 group"><BiChevronRight className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all text-gaming-primary" /> Membresias</Link></li>
              </ul>
            </div>

            {/* Links Section 2 */}
            <div className="lg:col-span-2">
              <h3 className="text-white font-bold font-orbitron uppercase tracking-wider mb-6 relative inline-block">
                Soporte
                <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gaming-primary"></span>
              </h3>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link to="/privacypolicy" className="text-gray-400 hover:text-gaming-primary transition-colors flex items-center gap-2 group"><BiChevronRight className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all text-gaming-primary" /> Privacidad</Link></li>
                <li><Link to="/refundpolicy" className="text-gray-400 hover:text-gaming-primary transition-colors flex items-center gap-2 group"><BiChevronRight className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all text-gaming-primary" /> Reembolsos</Link></li>
                <li><Link to="/complaintsbook" className="text-gray-400 hover:text-gaming-primary transition-colors flex items-center gap-2 group"><BiChevronRight className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all text-gaming-primary" /> Reclamaciones</Link></li>
              </ul>
            </div>

            {/* Newsletter Section */}
            <div className="lg:col-span-4">
              <h3 className="text-white font-bold font-orbitron uppercase tracking-wider mb-6 relative inline-block">
                Newsletter
                <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gaming-primary"></span>
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                Suscríbete para recibir drops exclusivos y ofertas limitadas.
              </p>

              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico"
                  className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 pr-12 rounded-sm focus:outline-none focus:border-gaming-primary transition-colors"
                />
                <button
                  onClick={handleSubscribe}
                  className="absolute right-0 top-0 h-full px-4 text-gaming-primary hover:text-white hover:bg-gaming-primary transition-all duration-300"
                >
                  <BiChevronRight size={24} />
                </button>
              </div>
              {message && <p className={`mt-2 text-xs font-bold ${message.includes("exitosamente") ? "text-gaming-primary" : "text-red-500"}`}>{message}</p>}

              <div className="mt-8">
                <p className="text-white text-xs font-bold font-orbitron uppercase tracking-wider mb-4">Síguenos en</p>
                <div className="flex gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-sm text-gray-400 hover:text-gaming-dark hover:bg-gaming-primary hover:border-gaming-primary hover:-translate-y-1 transition-all duration-300"
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 bg-[#080808]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
              <p className="font-orbitron tracking-widest">
                COPYRIGHT © {new Date().getFullYear()} <span className="text-gaming-primary">EL TIO COINS</span>
              </p>
              <div className="flex gap-6">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
