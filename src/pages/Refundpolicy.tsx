import { FaClock } from "react-icons/fa6";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

export const Refundpolicy = () => {
    useEffect(() => {
        Aos.init({ duration: 800, once: true });
    }, []);

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gaming-dark">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="absolute -right-20 bottom-20 w-96 h-96 bg-gaming-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                <div
                    className="bg-zinc-900/80 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl"
                    data-aos="fade-up"
                >
                    <header className="mb-12 border-b border-white/10 pb-8">
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-4 font-orbitron">
                            Política de <span className="text-gaming-primary">Reembolso</span>
                        </h1>
                        <div className="flex items-center gap-2 text-zinc-400 font-rajdhani text-sm">
                            <FaClock className="text-gaming-primary" />
                            <span>Última modificación: 08 de Marzo, 2025</span>
                        </div>
                    </header>

                    <div className="space-y-12 text-zinc-300 font-rajdhani leading-relaxed">
                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                I. Solicitar reembolso
                            </h2>
                            <p className="mb-4">
                                Eltiocoins permite a los compradores solicitar reembolsos por productos en condiciones razonables. Emitiremos reembolsos en las siguientes condiciones:
                            </p>
                            <ul className="list-decimal list-inside space-y-4 shadow-inner bg-black/20 p-6 rounded-lg border border-white/5 marker:text-gaming-primary marker:font-bold">
                                <li><strong className="text-white">Productos no recibidos:</strong> Los productos no se entregaron completamente a los compradores dentro del tiempo de entrega programado. En este caso, los compradores pueden solicitar un reembolso.</li>
                                <li><strong className="text-white">Pago repetido:</strong> Los compradores realizaron pagos repetidos a un pedido. En este caso, podemos respetar la voluntad del comprador de dar un reembolso. Reembolsaremos uno de los pagos, o pagos múltiples (la premisa es que el pedido no se entrega).</li>
                                <li>A veces necesitamos su ayuda para verificar la información de pago. Si lo rechaza o no responde a nuestra solicitud dentro de los 7 días, su pedido será cancelado y reembolsado inmediatamente. Para algunos pedidos, si no completa la verificación dentro de los 2 días, su pedido será cancelado y reembolsado inmediatamente.</li>
                                <li>Cuando el monto de su pago sea menor que el monto del pedido, tendrá la oportunidad de compensar el saldo. Si lo rechaza o no responde dentro de los 7 días, su pedido será cancelado y reembolsado inmediatamente.</li>
                                <li>El producto recibido por el comprador no coincide con la descripción del mismo.</li>
                                <li>Debido a la naturaleza de los bienes virtuales, los compradores no necesitan pagar ningún costo de envío para obtener reembolsos.</li>
                            </ul>

                            <p className="mt-8 mb-4 font-bold text-white">En los siguientes casos, no podremos reembolsar a los compradores:</p>
                            <ul className="list-decimal list-inside space-y-4 shadow-inner bg-black/20 p-6 rounded-lg border border-white/5 marker:text-red-500 marker:font-bold">
                                <li><strong className="text-white">Entrega completada:</strong> los productos se han entregado al comprador según lo acordado y el comprador ha verificado y confirmado la recepción del pedido.</li>
                                <li>Transacciones realizadas fuera de eltiocoins.</li>
                                <li>No se emitirán reembolsos debido a la insatisfacción del comprador con el producto, artículos comprados por error y nunca informar el problema al equipo de soporte de eltiocoins dentro de las 72 horas y en el escenario de que la computadora del comprador no cumpla con los requisitos mínimos del Producto.</li>
                                <li>Al comprar cualquier producto en eltiocoins, el comprador comprende, reconoce y acepta esta exención de responsabilidad.</li>
                                <li>Eltiocoins no cubre reclamos fraudulentos. Nos reservamos el derecho de tomar acciones legales y suspender permanentemente la cuenta de un comprador por presentar reclamos fraudulentos.</li>
                                <li>Pedido no pagado: el comprador no puede solicitar un reembolso por el pedido no pagado.</li>
                                <li>Por cualquier motivo que no sean los motivos enumerados anteriormente. Los compradores solo deben confirmar la recepción del pedido después de verificar que el producto recibido es como se describe en la oferta y está en condiciones de funcionamiento. La confirmación de la recepción del pedido indica que el comprador está satisfecho con la compra y finaliza la transacción. Se considerará que el comprador ha aceptado los Bienes y/o Servicios adquiridos si el Comprador correspondiente no presenta ni presenta ninguna reclamación, problema o queja a eltiocoins dentro de las setenta y dos (72) horas posteriores a la entrega de los Bienes y/o Servicios adquiridos. No se otorgarán reembolsos por pedidos que se finalicen y completen.</li>
                            </ul>

                            <p className="mt-6 p-4 border-l-4 border-gaming-primary bg-gaming-primary/5 rounded-r">
                                En caso de desacuerdo, el comprador debe proporcionar información relevante (como registros de chat, capturas de pantalla de pedidos, etc.) al equipo de atención al cliente dentro de las 72 horas. Si el comprador no proporciona evidencia relevante dentro del límite de tiempo, se considerará que renuncia automáticamente a la oportunidad de resolver la disputa.
                            </p>
                        </section>

                        <section className="pt-8 border-t border-white/10">
                            <h3 className="text-xl font-bold text-gaming-primary mb-4 font-orbitron uppercase tracking-wider">
                                Política de cancelación de pedidos
                            </h3>
                            <p className="mb-6">
                                Debido a la naturaleza de nuestros productos/servicios, todas las compras son finales y no se aceptan cancelaciones una vez que el pedido ha sido realizado. Al completar una compra, el comprador reconoce y acepta que no habrá reembolsos ni modificaciones en el pedido.
                            </p>
                            <p className="mb-6">
                                En cuanto al reembolso, por favor contacta con nuestro servicio de atención al cliente en línea 24/7 bajo condiciones razonables. Tu solicitud de reembolso será verificada después de que envíes el número de pedido y el motivo del reembolso. Si la solicitud es aprobada, el reembolso será devuelto a la cuenta o tarjeta bancaria del comprador.
                            </p>
                            <div className="flex items-start gap-3 text-zinc-400 text-sm bg-black/30 p-4 rounded-lg">
                                <FaClock className="mt-1 text-gaming-primary shrink-0" />
                                <p>
                                    <strong className="text-white block mb-1">Tiempo de procesamiento del reembolso:</strong>
                                    Procesaremos la solicitud de reembolso en 5 días hábiles, pero el tiempo exacto del reembolso está determinado por la velocidad de procesamiento de los diferentes bancos.
                                </p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Refundpolicy;