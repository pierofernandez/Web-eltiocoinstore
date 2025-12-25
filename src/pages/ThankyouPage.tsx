import { Link, useNavigate, useParams } from 'react-router-dom';
import { useOrder, useUser } from '../hooks';
import { Loader } from '../components/shared/Loader';
import { CiCircleCheck } from 'react-icons/ci';
import { formatPrice } from '../helpers';
import { supabase } from '../supabase/client';
import { useEffect } from 'react';
import { useCurrencyStore } from '../store/currency.store';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { LuPackage, LuCreditCard, LuMapPin, LuHeart } from 'react-icons/lu';
import { motion } from 'framer-motion';

export const ThankyouPage = () => {
	const { id } = useParams<{ id: string }>();
	const { data, isLoading, isError } = useOrder(Number(id));
	const { isLoading: isLoadingSession } = useUser();
	const { currency, rates, baseCurrency } = useCurrencyStore();
	const navigate = useNavigate();

	useEffect(() => {
		supabase.auth.onAuthStateChange(async (event, session) => {
			if (event === 'SIGNED_OUT' || !session) {
				navigate('/login');
			}
		});
	}, [navigate]);

	if (isError) return (
		<div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center font-montserrat p-4">
			<div className="text-center space-y-4">
				<h1 className="text-2xl font-black text-white uppercase tracking-tighter">Error al cargar la orden</h1>
				<Link to="/" className="text-gaming-primary hover:underline uppercase text-xs font-bold tracking-widest">Volver al inicio</Link>
			</div>
		</div>
	);

	if (isLoading || !data || isLoadingSession) return <Loader />;

	return (
		<div className='min-h-screen bg-[#0a0a0b] text-white font-montserrat selection:bg-gaming-primary/30'>
			{/* Suble background ambient glow */}
			<div className='fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gaming-primary/5 rounded-full blur-[120px] pointer-events-none' />

			<main className='relative container mx-auto max-w-2xl px-6 py-16 md:py-24 flex flex-col items-center'>

				{/* Success Icon & Heading */}
				<motion.div
					initial={{ scale: 0.5, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					className='flex flex-col items-center text-center mb-10'
				>
					<div className="w-16 h-16 md:w-20 md:h-20 bg-gaming-primary/10 rounded-full flex items-center justify-center mb-6 border border-gaming-primary/20 shadow-[0_0_30px_rgba(112,244,104,0.1)]">
						<CiCircleCheck size={40} className='text-gaming-primary md:w-[48px] md:h-[48px]' />
					</div>
					<h1 className='text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter mb-2 leading-tight'>
						¡Gracias por tu compra!
					</h1>
					<p className='text-gray-500 text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium'>
						Pedido #{data.id} • {data.create_at ? data.create_at.split('T')[0] : 'Reciente'}
					</p>
				</motion.div>

				<div className='w-full space-y-6'>

					{/* Main Message Card */}
					<motion.div
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ delay: 0.1 }}
						className='bg-white/[0.03] border border-white/5 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden'
					>
						<div className='absolute top-0 right-0 p-4 opacity-5 pointer-events-none'>
							<LuHeart size={80} className='text-gaming-primary' />
						</div>

						<h3 className='text-lg font-bold text-white mb-4 uppercase tracking-wide flex items-center gap-2'>
							<span className='w-2 h-2 bg-gaming-primary rounded-full animate-pulse' />
							Hola, {data.customer.full_name.split(' ')[0]}
						</h3>
						<p className='text-gray-400 text-sm leading-relaxed mb-6'>
							Tu pago ha sido procesado con éxito. Para agilizar la entrega de tus productos digitales, por favor comparte tu comprobante con nosotros por el medio que prefieras.
						</p>

						<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
							<a
								href="https://wa.me/51977548397"
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center justify-center gap-3 bg-white text-black font-black uppercase tracking-widest text-[10px] py-4 rounded-xl hover:bg-gaming-primary transition-all duration-300 shadow-xl"
							>
								<FaWhatsapp size={16} /> WhatsApp
							</a>
							<a
								href="https://instagram.com/eltiocoins"
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center justify-center gap-3 bg-white/[0.05] border border-white/10 text-white font-black uppercase tracking-widest text-[10px] py-4 rounded-xl hover:bg-white/[0.1] transition-all"
							>
								<FaInstagram size={16} /> Instagram
							</a>
						</div>
					</motion.div>

					{/* Order Items Card */}
					<motion.div
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ delay: 0.2 }}
						className='bg-white/[0.02] border border-white/5 rounded-3xl p-6 md:p-8'
					>
						<h3 className='text-[10px] md:text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2'>
							<LuPackage size={14} /> Resumen de Productos
						</h3>

						<ul className='space-y-6'>
							{data.orderItems.map((item, index) => (
								<li key={index} className='flex items-center gap-4 group'>
									<div className='w-14 h-14 bg-black/40 rounded-xl overflow-hidden border border-white/5 p-2 flex-shrink-0'>
										<img
											src={item.productImage || '/img/placeholder-gaming.png'}
											alt={item.productName}
											className='w-full h-full object-contain transition-transform group-hover:scale-110'
										/>
									</div>
									<div className='flex-1 min-w-0'>
										<div className='flex justify-between items-start gap-2'>
											<span className='font-bold text-sm text-white truncate uppercase tracking-tight'>{item.productName}</span>
											<span className='text-sm font-black text-gray-100 whitespace-nowrap'>
												{formatPrice(item.price * item.quantity, currency, rates, baseCurrency)}
											</span>
										</div>
										<p className='text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-0.5'>Cantidad: {item.quantity}</p>
									</div>
								</li>
							))}
						</ul>

						<div className='mt-8 pt-6 border-t border-white/5 flex justify-between items-center'>
							<span className='text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]'>Inversión Total</span>
							<span className='text-2xl font-black text-gaming-primary shadow-gaming-primary/20 drop-shadow-md font-orbitron'>
								{formatPrice(data.totalAmount, currency, rates, baseCurrency)}
							</span>
						</div>
					</motion.div>

					{/* Digital Info Card */}
					<motion.div
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ delay: 0.3 }}
						className='grid grid-cols-1 md:grid-cols-2 gap-4'
					>
						<div className='bg-white/[0.02] border border-white/5 rounded-2xl p-6'>
							<div className='flex items-center gap-3 mb-3 text-gray-400'>
								<LuCreditCard size={18} />
								<span className='text-[10px] font-black uppercase tracking-widest'>Método</span>
							</div>
							<p className='text-xs font-bold text-white uppercase tracking-tight'>
								{data.paymentScreenshot ? 'Yape / Plin' : 'PayPal / Tarjeta'}
							</p>
							<p className='text-[11px] text-gray-500 mt-1 uppercase truncate'>{data.customer.email}</p>
						</div>

						<div className='bg-white/[0.02] border border-white/5 rounded-2xl p-6'>
							<div className='flex items-center gap-3 mb-3 text-gray-400'>
								<LuMapPin size={18} />
								<span className='text-[10px] font-black uppercase tracking-widest'>Ubicación</span>
							</div>
							<p className='text-xs font-bold text-white uppercase tracking-tight'>
								{data.address.city}, {data.address.country}
							</p>
							<p className='text-[11px] text-gray-500 mt-1 uppercase'>{data.address.state}</p>
						</div>
					</motion.div>
				</div>

				{/* Footer Actions */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.5 }}
					className='mt-16 flex flex-col items-center gap-6'
				>
					<Link
						to='/monedas'
						className='text-white/40 hover:text-white uppercase font-black tracking-[0.3em] text-[10px] transition-colors border-b border-white/10 hover:border-white/40 pb-1'
					>
						Seguir explorando la tienda
					</Link>

					<div className="flex items-center gap-4 py-8 border-t border-white/5 w-full justify-center">
						<img src="/img/logotiocoins.webp" alt="Tio Coins Logo" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
					</div>
				</motion.div>
			</main>
		</div>
	);
};
