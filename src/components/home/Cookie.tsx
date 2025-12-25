import { useEffect, useState } from "react";

export const Cookie = () => {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    const yaMostrado = sessionStorage.getItem("ofertaMostrada");

    if (!yaMostrado) {
      setMostrar(true);
      sessionStorage.setItem("ofertaMostrada", "true");
    }
  }, []);

  if (!mostrar) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative">
        <a href="/monedas" rel="noopener noreferrer">
          <img
            src="/img/oferta.webp"
            alt="Oferta"
            className="max-w-[90vw] max-h-[90vh] rounded shadow-lg cursor-pointer"
          />
        </a>
        <button
          onClick={() => setMostrar(false)}
          className="absolute top-2 right-2 bg-gaming-card text-white hover:text-gaming-primary border border-white/10 rounded-full w-8 h-8 flex items-center justify-center text-sm shadow transition-colors"
        >
          ✕
        </button>
      </div>
    </div>
  );

};

