import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "../supabase/client";
import toast, { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

// Esquema de validación con los nombres de Supabase
const complaintSchema = z.object({
    name: z.string().min(1, "El nombre es requerido"),
    email: z.string().email("Debe ser un correo válido"),
    dni: z.string().min(8, "El DNI debe tener al menos 8 caracteres"),
    phone: z.string().min(9, "El teléfono debe tener al menos 9 dígitos"),
    claim_or_complaint: z.string().min(1, "Debe seleccionar Reclamo o Queja"),
    affair: z.string().min(1, "El asunto es requerido"),
    details: z.string().min(10, "Debe describir el problema con al menos 10 caracteres"),
    privacyPolicy: z.literal(true, {
        errorMap: () => ({ message: "Debes aceptar las Políticas y privacidad" })
    })
});

// Definir el tipo basado en el esquema
type ComplaintFormData = z.infer<typeof complaintSchema>;

export const ComplaintsBook = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ComplaintFormData>({
        resolver: zodResolver(complaintSchema),
    });

    useEffect(() => {
        Aos.init({ duration: 800, once: true });
    }, []);

    const onSubmit = async (data: ComplaintFormData) => {
        console.log("Datos enviados:", data);

        try {
            // Insertar datos en Supabase
            const { error } = await supabase.from("complaints_book").insert([
                {
                    name: data.name,
                    email: data.email,
                    dni: Number(data.dni),
                    phone: Number(data.phone),
                    claim_or_complaint: data.claim_or_complaint,
                    affair: data.affair,
                    details: data.details
                }
            ]);

            if (error) {
                console.error("Error al enviar el formulario:", error.message);
                toast.error("Hubo un error al enviar el formulario.");
            } else {
                toast.success("Formulario enviado correctamente");
                reset();
            }
        } catch (err) {
            console.error("Error inesperado:", err);
            toast.error("Hubo un error inesperado al enviar el formulario.");
        }
    };

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gaming-dark flex justify-center items-center">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="absolute -left-20 top-20 w-96 h-96 bg-gaming-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

            <Toaster position="top-center" reverseOrder={false} />

            <div className="w-full max-w-4xl relative z-10" data-aos="fade-up">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-zinc-900/80 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl"
                >
                    <header className="mb-10 text-center">
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-2 font-orbitron">
                            Libro de <span className="text-gaming-primary">Reclamaciones</span>
                        </h1>
                        <p className="text-zinc-400 font-rajdhani">Déjanos saber tu experiencia para seguir mejorando.</p>
                    </header>

                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2 font-orbitron flex items-center gap-2">
                            <span className="w-2 h-8 bg-gaming-primary rounded-sm"></span>
                            1. Datos del Cliente
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-gaming-primary text-xs font-bold mb-2 uppercase tracking-wide font-orbitron">
                                    Nombre Completo
                                </label>
                                <input
                                    {...register("name")}
                                    className="bg-black/40 border border-white/10 rounded-lg py-3 px-4 w-full text-white placeholder-zinc-600 focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all font-rajdhani"
                                    placeholder="Ej: John Doe"
                                />
                                {errors.name && <p className="text-red-500 text-xs italic mt-1 font-rajdhani">{errors.name.message}</p>}
                            </div>

                            <div>
                                <label className="block text-gaming-primary text-xs font-bold mb-2 uppercase tracking-wide font-orbitron">
                                    E-mail
                                </label>
                                <input
                                    {...register("email")}
                                    className="bg-black/40 border border-white/10 rounded-lg py-3 px-4 w-full text-white placeholder-zinc-600 focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all font-rajdhani"
                                    placeholder="Ej: john@example.com"
                                />
                                {errors.email && <p className="text-red-500 text-xs italic mt-1 font-rajdhani">{errors.email.message}</p>}
                            </div>

                            <div>
                                <label className="block text-gaming-primary text-xs font-bold mb-2 uppercase tracking-wide font-orbitron">
                                    Documento de Identidad (DNI)
                                </label>
                                <input
                                    {...register("dni")}
                                    className="bg-black/40 border border-white/10 rounded-lg py-3 px-4 w-full text-white placeholder-zinc-600 focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all font-rajdhani"
                                    placeholder="Ej: 12345678"
                                />
                                {errors.dni && <p className="text-red-500 text-xs italic mt-1 font-rajdhani">{errors.dni.message}</p>}
                            </div>

                            <div>
                                <label className="block text-gaming-primary text-xs font-bold mb-2 uppercase tracking-wide font-orbitron">
                                    Teléfono
                                </label>
                                <input
                                    {...register("phone")}
                                    className="bg-black/40 border border-white/10 rounded-lg py-3 px-4 w-full text-white placeholder-zinc-600 focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all font-rajdhani"
                                    placeholder="Ej: 987654321"
                                />
                                {errors.phone && <p className="text-red-500 text-xs italic mt-1 font-rajdhani">{errors.phone.message}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2 font-orbitron flex items-center gap-2">
                            <span className="w-2 h-8 bg-gaming-primary rounded-sm"></span>
                            2. Reclamación y pedido
                        </h2>

                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-gaming-primary text-xs font-bold mb-2 uppercase tracking-wide font-orbitron">
                                    Reclamo / Queja
                                </label>
                                <div className="relative">
                                    <select
                                        {...register("claim_or_complaint")}
                                        className="bg-black/40 border border-white/10 rounded-lg py-3 px-4 w-full text-white placeholder-zinc-600 focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all font-rajdhani appearance-none"
                                    >
                                        <option value="" className="bg-zinc-900 text-zinc-500">Selecciona una opción</option>
                                        <option value="Reclamo" className="bg-zinc-900">Reclamo</option>
                                        <option value="Queja" className="bg-zinc-900">Queja</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                    </div>
                                </div>
                                {errors.claim_or_complaint && <p className="text-red-500 text-xs italic mt-1 font-rajdhani">{errors.claim_or_complaint.message}</p>}
                            </div>

                            <div>
                                <label className="block text-gaming-primary text-xs font-bold mb-2 uppercase tracking-wide font-orbitron">
                                    Asunto
                                </label>
                                <input
                                    {...register("affair")}
                                    className="bg-black/40 border border-white/10 rounded-lg py-3 px-4 w-full text-white placeholder-zinc-600 focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all font-rajdhani"
                                    placeholder="Ej: Problema con la entrega de monedas"
                                />
                                {errors.affair && <p className="text-red-500 text-xs italic mt-1 font-rajdhani">{errors.affair.message}</p>}
                            </div>

                            <div>
                                <label className="block text-gaming-primary text-xs font-bold mb-2 uppercase tracking-wide font-orbitron">
                                    Detalles del problema
                                </label>
                                <textarea
                                    {...register("details")}
                                    className="bg-black/40 border border-white/10 rounded-lg py-3 px-4 w-full text-white placeholder-zinc-600 focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all font-rajdhani h-48 resize-none"
                                    placeholder="Describe detalladamente lo sucedido..."
                                ></textarea>
                                {errors.details && <p className="text-red-500 text-xs italic mt-1 font-rajdhani">{errors.details.message}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="mb-8">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                {...register("privacyPolicy")}
                                className="appearance-none w-5 h-5 border border-white/20 rounded bg-black/40 checked:bg-gaming-primary checked:border-gaming-primary focus:ring-gaming-primary transition-all relative cursor-pointer"
                            />
                            <div className="text-zinc-300 text-sm font-rajdhani group-hover:text-white transition-colors">
                                He leído y acepto las <span className="text-gaming-primary underline">Políticas de Privacidad</span>
                            </div>
                        </label>
                        {errors.privacyPolicy && <p className="text-red-500 text-xs italic mt-1 font-rajdhani ml-8">{errors.privacyPolicy.message}</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gaming-primary hover:bg-gaming-primary/90 text-black font-bold py-4 px-6 rounded-lg shadow-[0_0_15px_rgba(112,244,104,0.3)] hover:shadow-[0_0_25px_rgba(112,244,104,0.5)] transition-all font-orbitron uppercase tracking-wider transform hover:-translate-y-1"
                    >
                        Enviar Reclamo
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ComplaintsBook;