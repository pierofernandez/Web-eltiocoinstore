import { FaHeadset, FaPlus, FaMinus } from 'react-icons/fa';
import Aos from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from 'react';

export const Questions = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const phoneNumber = '+51977548397';
  const defaultMessage = 'Hola!, Tienes alguna pregunta?, hazmela saber!';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  const faqs = [
    {
      question: "¿Cómo comprar en eltiocoins?",
      answer: "Inicia sesión o regístrate en Eltiocoins. Selecciona tu producto y haz clic en (Comprar ahora). Confirma en la página de pago, elige tu método y presiona (Pago Seguro). Revisa los detalles en (Orden de Compra).",
    },
    {
      question: "¿Por qué elegir eltiocoins?",
      answer: "Entrega como maximo en 1h si los datos son correctos. Seguridad garantizada para tu cuenta. Reembolso total en 24 horas si ocurre algún error. Tenemos Streamers de que avalan nuestro servicio.",
    },
    {
      question: "¿Es eltiocoins legítimo?",
      answer: "eltiocoins comenzó en 2020 y lleva más de 4 años ofreciendo servicios de juego a jugadores de todo el mundo. La seguridad siempre es nuestra prioridad, realizamos entregas rápidas y garantizamos la seguridad de su cuenta al mismo tiempo.",
    },
    {
      question: "¿Cuáles son los métodos de pago disponibles?",
      answer: "Aceptamos PayPal como método principal, así como tarjetas de crédito y débito vinculadas a PayPal. Esto garantiza una experiencia de pago segura, rápida y sin complicaciones.",
    },
    {
      question: "¿Puedo comprar monedas en diferentes plataformas (PS, Xbox, PC)?",
      answer: "Sí, en Eltiocoins puedes comprar monedas para PlayStation, Xbox y PC sin problemas. Solo asegúrate de seleccionar la plataforma correcta al momento de hacer tu pedido para garantizar una entrega rápida y sin inconvenientes.",
    },
    {
      question: "¿Qué hago si tengo un problema con mi compra?",
      answer: "Si tienes algún inconveniente con tu compra, no te preocupes. Contamos con canales de atención por WhatsApp y una comunidad abierta en WhatsApp, donde nuestro equipo estará listo para ayudarte y resolver cualquier duda o problema que tengas.",
    },
  ];

  useEffect(() => {
    Aos.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gaming-dark">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute -left-20 top-20 w-72 h-72 bg-gaming-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute -right-20 bottom-20 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto">
        {/* Header Section */}
        <div
          className="text-center mb-16"
          data-aos="fade-up"
        >
          <span className="text-gaming-primary font-bold tracking-widest text-sm uppercase mb-4 block">Soporte</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-orbitron">
            Preguntas Frecuentes
          </h2>
          <div className="h-1 w-20 bg-gaming-primary mx-auto rounded-full"></div>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 50}
                className="group border border-white/5 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-start justify-between gap-4"
                >
                  <h3 className={`text-lg font-bold font-orbitron transition-colors duration-300 ${isOpen ? 'text-gaming-primary' : 'text-white'}`}>
                    {faq.question}
                  </h3>
                  <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-gaming-primary border-gaming-primary text-black rotate-180' : 'text-white/50'}`}>
                    {isOpen ? <FaMinus size={10} /> : <FaPlus size={10} />}
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 mt-2">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-16"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-gaming-primary/20 to-blue-500/20 backdrop-blur-md border border-white/10">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-3 rounded-full bg-gaming-dark/80 hover:bg-gaming-primary hover:text-black text-white transition-all duration-300 font-bold font-orbitron"
            >
              <FaHeadset className="text-xl" />
              <span>Contactar Soporte</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

