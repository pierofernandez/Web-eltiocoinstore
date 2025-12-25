import { FaClock } from "react-icons/fa6";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

export const PrivacyPolicy = () => {
    useEffect(() => {
        Aos.init({ duration: 800, once: true });
    }, []);

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gaming-dark">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="absolute -left-20 top-20 w-96 h-96 bg-gaming-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                <div
                    className="bg-zinc-900/80 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl"
                    data-aos="fade-up"
                >
                    <header className="mb-12 border-b border-white/10 pb-8">
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-4 font-orbitron">
                            Política de <span className="text-gaming-primary">Privacidad</span>
                        </h1>
                        <div className="flex items-center gap-2 text-zinc-400 font-rajdhani text-sm">
                            <FaClock className="text-gaming-primary" />
                            <span>Última modificación: 08 de Marzo, 2025</span>
                        </div>
                    </header>

                    <div className="space-y-12 text-zinc-300 font-rajdhani leading-relaxed">
                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                I. Aviso de privacidad
                            </h2>
                            <p>
                                Eltiocoins y sus empresas afiliadas (en conjunto, la “eltiocoins”) respetan sus derechos de privacidad y reconocen la importancia de proteger la información personal (según se define a continuación) que usted nos proporciona. Esta Política de privacidad describe cómo la Empresa recopila, almacena y utiliza la información personal que usted nos proporciona a través de los sitios web de la Empresa y a través de las comunicaciones telefónicas o por correo electrónico que pueda tener con nosotros. Esta Política de privacidad también describe las opciones disponibles para usted con respecto al uso que hace la Empresa de la información personal que usted nos proporciona, y las acciones que puede tomar para acceder a esta información y solicitar que la Empresa la corrija o la elimine.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                II. Consentimiento
                            </h2>
                            <p>
                                Al utilizar los sitios web de la Compañía, usted reconoce que ha leído esta Política de Privacidad y acepta las prácticas descritas en este documento con respecto a la recopilación y el uso por parte de la Compañía de la información personal que usted nos proporciona. Esta es la Política de Privacidad completa y exclusiva de la Compañía y reemplaza cualquier versión anterior. Nos reservamos el derecho de cambiar esta Política de Privacidad de acuerdo con los términos aquí establecidos en cualquier momento, por lo que le recomendamos visitar esta página con frecuencia, revisar esta Política de Privacidad y mantenerse informado sobre cualquier cambio en ella. Si, después de revisarla, aún tiene preguntas sobre alguna parte de esta Política de Privacidad, comuníquese con la Compañía utilizando la información de contacto proporcionada en la página de Contacto.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                III. Recopilación y uso de información personal
                            </h2>
                            <p>
                                “Información personal” significa información que puede identificarlo como un individuo específico, como su nombre, dirección, número de teléfono, dirección de correo electrónico u otra información de contacto. En todos los sitios web de la Compañía que recopilan información personal, describimos específicamente qué información se requiere para brindarle el producto, servicio o característica que ha solicitado. La recopilación y el uso de datos personales de nuestros usuarios se lleva a cabo de acuerdo con las leyes aplicables y las mejores prácticas de privacidad.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                IV. ¿Cuándo podemos recopilar su información personal?
                            </h2>
                            <div className="space-y-2">
                                <p>Podemos recopilar información personal directamente de usted cuando:</p>
                                <ul className="list-disc list-inside space-y-2 pl-4 marker:text-gaming-primary">
                                    <li>Se comunica con nosotros (por ejemplo, cuando envía un formulario de solicitud para convertirse en nuestro cliente o cuando se comunica con nosotros para cualquier consulta).</li>
                                    <li>Se registra o se suscribe a un Producto y/o Servicio específico o a nuestras publicaciones (por ejemplo, boletines informativos).</li>
                                    <li>Participa en cualquiera de nuestras encuestas.</li>
                                    <li>Ingresa o participa en cualquier competencia, concurso o programa de fidelización dirigido/organizado por eltiocoins.</li>
                                    <li>Registra interés y/o solicitud de información o se suscribe a nuestros Productos y/o Servicios.</li>
                                    <li>Responde a cualquier material de marketing que enviemos.</li>
                                    <li>Visita o navega por nuestros sitios web.</li>
                                    <li>Presenta una queja ante nosotros.</li>
                                    <li>Nos proporciona comentarios (por ejemplo, a través de nuestros sitios web o en copia impresa).</li>
                                </ul>
                                <p className="mt-4">
                                    Además de la información personal obtenida directamente de usted, también podemos obtener su información personal de terceros con los que tratamos o estamos conectados con usted (agencias de referencia crediticia o instituciones financieras), y de otras fuentes en las que haya dado su consentimiento para la divulgación de información relacionada con usted, y/o cuando de otra manera esté legalmente permitido.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                V. Registro
                            </h2>
                            <p>
                                Cuando se registra en este sitio, primero debe completar el formulario de registro en línea, que requiere que cree un nombre de usuario y una contraseña. Durante el registro, también se le solicita que proporcione información personal, que puede incluir nombre, dirección de facturación, dirección de envío, número de teléfono, dirección de correo electrónico, número de tarjeta de crédito y fecha de vencimiento de la tarjeta de crédito. Usamos esta información para poder comunicarnos con usted acerca de los servicios y productos en el sitio o sitios en los que ha expresado interés o solicitado y para facilitar la finalización de un pedido.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                VI. Promociones, Concursos y Sorteo
                            </h2>
                            <p>
                                De vez en cuando, la Compañía puede brindarle la oportunidad de participar en promociones, concursos o sorteos en su(s) sitio(s) web. Dichas promociones, concursos y sorteos también se regirán por las reglas y regulaciones publicadas con dichas promociones, concursos y sorteos. Si participa, deberá registrarse en la Compañía, lo que requerirá que proporcione cierta Información Personal. La participación en estas promociones, concursos y sorteos es completamente voluntaria y, por lo tanto, tiene la opción de registrarse y proporcionar su Información Personal o no. La información solicitada generalmente incluye información de contacto, como nombre, dirección de envío, dirección de correo electrónico y número de teléfono. Usaremos esta información para notificar a los ganadores y otorgar premios. Además, durante su proceso de registro, puede optar por recibir comunicaciones relacionadas adicionales de nuestra parte. Si decide optar por participar, usaremos la información proporcionada para enviarle las comunicaciones descritas en esta Política de Privacidad.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                VII. Otra información recopilada
                            </h2>
                            <p>
                                Es posible que se recopile cierta información automáticamente cada vez que visite los sitios web de la Compañía, como cookies e información de la computadora. Además, es posible que se recopile información de otras fuentes independientes de terceros. También recopilamos información sobre las páginas que visita dentro de este sitio. Estos datos de visitas al sitio se identifican únicamente mediante una URL única.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                VIII. Cookies
                            </h2>
                            <p>
                                La Compañía utiliza cookies de identificación de sesión y cookies persistentes como parte de su interacción con su navegador. Una cookie es un identificador alfanumérico (un archivo) que los sitios web de la Compañía transfieren al disco duro de su computadora a través de un navegador web para permitir que sus sistemas reconozcan su navegador con fines de mantenimiento de registros. Una cookie de identificación de sesión caduca cuando cierra su navegador, mientras que una cookie persistente permanece en su disco duro durante un período prolongado de tiempo. Usamos cookies de identificación de sesión para facilitarle la navegación por nuestros sitios web. Usamos cookies persistentes para identificar y rastrear qué secciones de su sitio web visita con más frecuencia. También usamos cookies persistentes en áreas de su sitio web donde debe registrarse y donde puede personalizar la información que ve, de modo que no tenga que ingresar sus preferencias más de una vez.
                            </p>
                            <p className="mt-4">
                                Al configurar las opciones en su navegador, puede controlar cómo su sistema procesa las cookies. Sin embargo, si rechaza el uso de cookies, es posible que no pueda usar ciertas funciones de este sitio y es posible que se le solicite que vuelva a ingresar la información requerida para completar un pedido durante sesiones de navegador nuevas o interrumpidas.
                                Algunos de los socios comerciales de la Compañía (por ejemplo, los anunciantes) utilizan cookies en el sitio. No tenemos acceso ni control sobre estas cookies. En consecuencia, esta Política de privacidad cubre el uso de cookies por parte de la Compañía únicamente y no cubre el uso de cookies por parte de ningún anunciante.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                IX. Archivos de registro
                            </h2>
                            <p>
                                Como sucede con la mayoría de los sitios web, la Compañía recopila cierta información automáticamente y la almacena en archivos de registro. Esta información incluye direcciones de protocolo de Internet (IP), tipo de navegador, proveedor de servicios de Internet (ISP), páginas de referencia/salida, sistema operativo, sello de fecha/hora y datos de flujo de clics. La Compañía utiliza esta información para analizar tendencias, detectar fraudes, administrar los sitios de la Compañía, rastrear los movimientos de los usuarios en los sitios web y recopilar información demográfica sobre la base de usuarios de la Compañía en su conjunto.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                X. Uso de la información
                            </h2>
                            <p>
                                La Compañía recopila información personal para verificar la exactitud de su nombre, dirección de facturación y dirección de envío proporcionada, para detectar fraudes, para facturarle los productos y servicios adquiridos y para pagarle los productos y servicios vendidos. La Compañía utiliza su(s) dirección(es) de correo electrónico para comunicarse con usted en relación con el estado de su pedido cuando sea necesario y para enviarle un recibo de confirmación de compra/venta y una notificación de envío del pedido.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XI. Anuncios relacionados con el servicio
                            </h2>
                            <p>
                                La Compañía puede, pero no está obligada, a enviarle anuncios estrictamente relacionados con el servicio o en ocasiones excepcionales en las que sea necesario hacerlo. Por ejemplo, si nuestro servicio se suspende temporalmente por mantenimiento, podríamos enviarle un correo electrónico. Por lo general, no puede optar por no recibir estas comunicaciones, ya que no son de naturaleza promocional. Si no desea recibirlas, puede tener la opción de desactivar su cuenta.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XII. Investigación
                            </h2>
                            <p>
                                También recopilamos información con fines de investigación y para proporcionar informes anónimos a clientes internos y externos. La empresa utiliza la información recopilada para sus propios estudios demográficos y de marketing internos con el fin de mejorar el servicio al cliente y la oferta de productos.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XIII. Servicio al cliente
                            </h2>
                            <p>
                                Nos comunicaremos con usted para responder a sus consultas, proporcionarle los productos y servicios que solicita y administrar su cuenta. Nos comunicaremos con usted por correo electrónico, chat en vivo o teléfono, de acuerdo con sus deseos.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XIV. Preferencias
                            </h2>
                            <p>
                                La Compañía almacena información que recopila a través de cookies, archivos de registro y fuentes de terceros para crear un perfil de sus preferencias, con el fin de mejorar el contenido del sitio web de la Compañía para usted.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XV. Intercambio y divulgación de información
                            </h2>
                            <p>
                                La Compañía no vende ni alquila ninguna de la información recopilada a terceros para ningún propósito, pero sí comparte la información con terceros como se describe a continuación.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XVI. Proveedores de servicios
                            </h2>
                            <p>
                                La Compañía revela la información recopilada a proveedores de servicios externos necesarios para facilitar las siguientes operaciones subcontratadas: verificación de dirección, procesamiento de tarjetas de crédito, detección de fraude y envío de pedidos.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XVII. Cumplimiento de las autoridades legales
                            </h2>
                            <p>
                                Según lo requiera la ley y para hacer cumplir los derechos legales de los clientes o de la Compañía, y para cumplir con las leyes locales, estatales, federales e internacionales, la Compañía puede divulgar información a las agencias de aplicación de la ley.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XVIII. Elección y exclusión voluntaria
                            </h2>
                            <p>
                                Si ya no desea recibir las comunicaciones promocionales de la Compañía, puede optar por no recibirlas siguiendo las instrucciones incluidas en cada comunicación o enviando un correo electrónico a la Compañía a eltiocoins@gmail.com .
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XIX. Almacenamiento y seguridad
                            </h2>
                            <p>
                                La Compañía almacena la información que recopila en computadoras ubicadas en una instalación controlada y segura, protegida del acceso, uso o divulgación no autorizados, ya sea física o electrónica. La Compañía protege la privacidad e integridad de la información que recopila mediante el empleo de protocolos administrativos, salvaguardas técnicas y controles de seguridad física adecuados diseñados para limitar el acceso, detectar y prevenir el acceso no autorizado, la divulgación indebida, la alteración o la destrucción de la información bajo su control. Aunque la Compañía sigue los procedimientos establecidos anteriormente para proteger la Información Personal enviada a la Compañía, ningún método de transmisión a través de Internet o método de almacenamiento electrónico es perfectamente seguro.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 font-orbitron">
                                <span className="w-8 h-1 bg-gaming-primary rounded-full"></span>
                                XX. Transferencia internacional
                            </h2>
                            <p>
                                La información personal recopilada por la Compañía puede almacenarse y procesarse en los Estados Unidos o en cualquier otro país en el que la Compañía o sus afiliados, subsidiarias o agentes mantengan instalaciones, y al utilizar los sitios web de la Compañía, usted acepta cualquier transferencia de información personal fuera de su país.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;