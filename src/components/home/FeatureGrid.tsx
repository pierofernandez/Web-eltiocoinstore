import { FaHeart, FaComment, FaInstagram, FaTwitch } from "react-icons/fa";

export const FeatureGrid = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Stream Team / Partners Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4 font-orbitron">
              STREAM <span className="text-gaming-primary">TEAM</span>
            </h2>
            <div className="w-24 h-1 bg-gaming-primary mx-auto rounded-sm"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Card Corbacho */}
            <div className="bg-gaming-card/50 backdrop-blur-sm border border-white/5 p-6 rounded-sm flex items-center gap-6 hover:border-gaming-primary/50 transition-all duration-300 group">
              <div className="relative shrink-0">
                <div className="absolute -inset-1 bg-gradient-to-r from-gaming-primary to-yellow-600 rounded-full blur opacity-20 group-hover:opacity-60 transition-opacity"></div>
                <img
                  src="/img/corbacho22.webp"
                  alt="Corbacho"
                  className="relative w-20 h-20 rounded-full object-cover border-2 border-gaming-primary/30 group-hover:border-gaming-primary transition-colors"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-gaming-dark bg-gaming-primary px-2 py-0.5 rounded-sm text-xs font-bold font-orbitron uppercase">Partner Oficial</span>
                </div>
                <h3 className="text-xl font-bold text-white font-rajdhani mb-2">22corbacho</h3>
                <a href="https://www.twitch.tv/22corbacho" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-400 hover:text-gaming-primary transition-colors text-sm font-medium">
                  <FaTwitch />
                  twitch.tv/22corbacho
                </a>
              </div>
            </div>

            {/* Card Rocío */}
            <div className="bg-gaming-card/50 backdrop-blur-sm border border-white/5 p-6 rounded-sm flex items-center gap-6 hover:border-gaming-primary/50 transition-all duration-300 group">
              <div className="relative shrink-0">
                <div className="absolute -inset-1 bg-gradient-to-r from-gaming-primary to-yellow-600 rounded-full blur opacity-20 group-hover:opacity-60 transition-opacity"></div>
                <img
                  src="/img/rociovalentina.webp"
                  alt="Rocío Valentina"
                  className="relative w-20 h-20 rounded-full object-cover border-2 border-gaming-primary/30 group-hover:border-gaming-primary transition-colors"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-gaming-dark bg-gaming-primary px-2 py-0.5 rounded-sm text-xs font-bold font-orbitron uppercase">Partner Oficial</span>
                </div>
                <h3 className="text-xl font-bold text-white font-rajdhani mb-2">Rocío Valentina</h3>
                <a href="https://www.twitch.tv/rociovalentina" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-400 hover:text-gaming-primary transition-colors text-sm font-medium">
                  <FaTwitch />
                  twitch.tv/rociovalentina
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Instagram Posts Section */}
        <div className="relative">
          {/* Cabecera */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <FaInstagram className="text-gaming-primary text-2xl" />
              <span className="text-gaming-primary font-bold font-orbitron tracking-wider">Últimas Publicaciones</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4 font-orbitron">
              Síguenos en{" "}
              <span className="bg-gradient-to-r from-gaming-primary to-gaming-accent bg-clip-text text-transparent">
                Instagram
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-rajdhani text-lg">
              Mantente al día con nuestras últimas novedades, promociones y contenido exclusivo
            </p>
          </div>

          {/* Posts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Post Rocío */}
            <div className="group relative bg-gaming-card backdrop-blur-sm rounded-sm overflow-hidden border border-white/10 hover:border-gaming-primary transition-colors duration-300 shadow-lg hover:shadow-gaming-primary/10">
              <div className="relative aspect-square">
                <img
                  src="/img/rocio.webp"
                  alt="Instagram Post 1"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <FaHeart className="text-gaming-primary text-lg" />
                        <span className="font-bold font-orbitron">11.0k</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaComment className="text-white text-lg" />
                        <span className="font-bold font-orbitron">9,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Post Corbacho */}
            <div className="group relative bg-gaming-card backdrop-blur-sm rounded-sm overflow-hidden border border-white/10 hover:border-gaming-primary transition-colors duration-300 shadow-lg hover:shadow-gaming-primary/10">
              <div className="relative aspect-square">
                <img
                  src="/img/corbacho.webp"
                  alt="Instagram Post 2"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <FaHeart className="text-gaming-primary text-lg" />
                        <span className="font-bold font-orbitron">1.1k</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaComment className="text-white text-lg" />
                        <span className="font-bold font-orbitron">40</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Post Zeka */}
            <div className="group relative bg-gaming-card backdrop-blur-sm rounded-sm overflow-hidden border border-white/10 hover:border-gaming-primary transition-colors duration-300 shadow-lg hover:shadow-gaming-primary/10">
              <div className="relative aspect-square">
                <img
                  src="/img/zekagamers.webp"
                  alt="Instagram Post 3"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <FaHeart className="text-gaming-primary text-lg" />
                        <span className="font-bold font-orbitron">1.0k</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaComment className="text-white text-lg" />
                        <span className="font-bold font-orbitron">330</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instagram Follow Button */}
          <div className="mt-12 text-center">
            <a
              href="https://www.instagram.com/eltiocoins/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gaming-primary rounded-sm text-gaming-dark font-black font-orbitron hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 uppercase tracking-widest shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)]"
            >
              <FaInstagram className="text-2xl" />
              <span>Seguir en Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
