import { Link, useNavigate } from "react-router-dom";
import { FormCheckout } from "../components/checkout/FormCheckout";
import { useCartStore } from "../store/cart.store";
import { ItemsCheckout } from "../components/checkout/ItemsCheckout";
import { useUser } from "../hooks";
import { useEffect } from "react";
import { supabase } from "../supabase/client";
import { Loader } from "../components/shared";
import { motion } from "framer-motion";
import { HiOutlineShoppingBag } from 'react-icons/hi';

export const CheckoutPage = () => {
  const totalItems = useCartStore((state) => state.totalItemsInCart);
  const { isLoading } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT" || !session) {
        navigate("/login");
      }
    });
  }, [navigate]);

  if (isLoading) return <Loader />;

  return (
    <div className="min-h-screen bg-[#050505] text-white font-montserrat relative overflow-hidden">
      {/* Subtle ambient glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[50%] bg-gaming-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[50%] bg-gaming-primary/5 blur-[150px] rounded-full pointer-events-none" />

      {/* HEADER / NAVBAR */}
      <nav className="relative z-20 border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group transition-transform duration-300 hover:scale-105">
            <img
              src="/img/logotiocoins.webp"
              alt="Logo"
              className="h-10 w-auto"
            />
          </Link>
          <div className="hidden sm:flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">
            <span className="text-gaming-primary">Checkout</span>
            <span className="w-8 h-[1px] bg-white/10" />
            <span>Confirmación</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        {totalItems === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center"
          >
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-gaming-primary/10 blur-3xl rounded-full" />
              <div className="relative w-24 h-24 flex items-center justify-center border border-white/10 rounded-full bg-white/[0.02]">
                <HiOutlineShoppingBag size={40} className="text-gray-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4 tracking-tight">Tu carrito está vacío</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto text-sm leading-relaxed">
              Parece que aún no has seleccionado tus productos favoritos. Vuelve a nuestra tienda para continuar explorando.
            </p>
            <Link
              to="/monedas"
              className="inline-block py-4 px-12 bg-white text-black font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-gaming-primary transition-all duration-300 shadow-2xl hover:shadow-gaming-primary/20"
            >
              Explorar Productos
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* FORM AREA */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-7 space-y-8"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[9px] uppercase tracking-[0.4em] text-gaming-primary font-black">Resumen de Envío</span>
                <h1 className="text-3xl font-black tracking-tight uppercase">Finalizar Compra</h1>
              </div>

              <div className="bg-white/[0.02] backdrop-blur-2xl rounded-3xl p-6 sm:p-10 border border-white/5 shadow-2xl">
                {/* AVISO IMPORTANTE - Sutil */}
                <div className="mb-8 p-5 bg-gaming-primary/5 border border-gaming-primary/10 rounded-2xl flex items-center gap-5">
                  <span className="text-xl">⚠️</span>
                  <p className="text-[10px] text-gaming-primary/80 leading-relaxed uppercase tracking-widest font-bold">
                    Importante: Activa compras por internet/extranjero antes de procesar el pago.
                  </p>
                </div>

                <FormCheckout />
              </div>
            </motion.div>

            {/* SUMMARY AREA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-5 h-fit lg:sticky lg:top-10"
            >
              <div className="bg-white/[0.02] backdrop-blur-2xl rounded-3xl p-6 sm:p-10 border border-white/5 shadow-2xl">
                <div className="mb-8">
                  <h3 className="text-xl font-bold tracking-tight mb-1 uppercase">Tu Pedido</h3>
                  <p className="text-gray-500 text-xs font-medium uppercase tracking-widest">
                    {totalItems} producto{totalItems !== 1 ? "s" : ""} seleccionados
                  </p>
                </div>

                <ItemsCheckout />
              </div>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
};
