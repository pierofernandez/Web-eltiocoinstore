import { useParams, Link } from 'react-router-dom';
import { useOrder } from '../hooks';
import { Loader } from '../components/shared/Loader';
import { formatDateLong, formatPrice } from '../helpers';
import { useCurrencyStore } from '../store/currency.store';
import { motion } from 'framer-motion';
import { LuPackage, LuCreditCard, LuMapPin, LuArrowLeft } from 'react-icons/lu';

export const OrderUserPage = () => {
	const { id } = useParams<{ id: string }>();
	const { data: order, isLoading } = useOrder(Number(id!));
	const { currency, rates, baseCurrency } = useCurrencyStore();

	if (isLoading || !order) return <Loader />;

	return (
		<div className='min-h-screen bg-[#0a0a0b] text-white font-montserrat selection:bg-gaming-primary/30 relative overflow-hidden'>
			{/* Ambient background glow */}
			<div className='fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gaming-primary/5 rounded-full blur-[120px] pointer-events-none' />

			<main className='relative container mx-auto max-w-4xl px-6 py-12'>

				{/* Back Button & Title */}
				<div className='flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6'>
					<Link
						to="/account/pedidos"
						className='group inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-colors'
					>
						<LuArrowLeft size={16} className='transition-transform group-hover:-translate-x-1' />
						Volver a mis pedidos
					</Link>

					<div className='text-left md:text-right'>
						<h1 className='text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter text-white leading-tight'>
							Detalle de <span className='text-gaming-primary'>Pedido</span>
						</h1>
						<p className='text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mt-1'>
							Orden #{id} • {order.create_at ? formatDateLong(order.create_at).split('de')[0] : 'Reciente'}
						</p>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

					{/* Left Column: Items */}
					<div className='lg:col-span-2 space-y-6'>
						<motion.div
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							className='bg-white/[0.02] border border-white/5 rounded-[32px] p-6 md:p-8'
						>
							<h3 className='text-[10px] md:text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-8 flex items-center gap-2'>
								<LuPackage size={14} /> Productos Comprados
							</h3>

							<ul className='space-y-8'>
								{order.orderItems.map((item, index) => (
									<li key={index} className='flex items-center gap-4 md:gap-6 group'>
										<div className='w-14 h-14 md:w-16 md:h-16 bg-black/40 rounded-2xl overflow-hidden border border-white/5 p-3 flex-shrink-0'>
											<img
												src={item.productImage || '/img/placeholder-gaming.png'}
												alt={item.productName}
												className='w-full h-full object-contain transition-transform group-hover:scale-110'
											/>
										</div>
										<div className='flex-1 min-w-0'>
											<div className='flex justify-between items-start gap-2'>
												<span className='font-bold text-xs sm:text-sm text-white truncate uppercase tracking-tight'>{item.productName}</span>
												<span className='text-xs sm:text-sm font-black text-white whitespace-nowrap'>
													{formatPrice(item.price * item.quantity, currency, rates, baseCurrency)}
												</span>
											</div>
											<div className='flex items-center gap-3 mt-1'>
												<p className='text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-widest font-bold'>Cant: {item.quantity}</p>
												<span className='w-0.5 h-0.5 bg-white/10 rounded-full' />
												<p className='text-[9px] sm:text-[10px] text-gaming-primary uppercase tracking-widest font-bold'>
													{formatPrice(item.price, currency, rates, baseCurrency)}
												</p>
											</div>
										</div>
									</li>
								))}
							</ul>

							<div className='mt-10 pt-8 border-t border-white/5 flex justify-between items-center'>
								<span className='text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]'>Total del Pedido</span>
								<span className='text-xl sm:text-2xl md:text-3xl font-black text-gaming-primary font-orbitron drop-shadow-[0_0_15px_rgba(112,244,104,0.2)]'>
									{formatPrice(order.totalAmount, currency, rates, baseCurrency)}
								</span>
							</div>
						</motion.div>
					</div>

					{/* Right Column: Info Cards */}
					<div className='space-y-6'>
						{/* Status Card */}
						<motion.div
							initial={{ x: 20, opacity: 0 }}
							animate={{ x: 0, opacity: 1 }}
							transition={{ delay: 0.1 }}
							className='bg-gaming-primary/5 border border-gaming-primary/20 rounded-3xl p-6 backdrop-blur-md'
						>
							<span className='text-[9px] font-black text-gaming-primary uppercase tracking-[0.3em] block mb-2'>Estado de Entrega</span>
							<div className='flex items-center gap-3'>
								<div className='w-2 h-2 bg-gaming-primary rounded-full animate-pulse' />
								<span className='text-lg font-black text-white uppercase tracking-tight'>{order.status}</span>
							</div>
						</motion.div>

						{/* Payment Info */}
						<motion.div
							initial={{ x: 20, opacity: 0 }}
							animate={{ x: 0, opacity: 1 }}
							transition={{ delay: 0.2 }}
							className='bg-white/[0.02] border border-white/5 rounded-3xl p-6'
						>
							<div className='flex items-center gap-3 mb-4 text-gray-500'>
								<LuCreditCard size={18} />
								<span className='text-[10px] font-black uppercase tracking-widest'>Pago</span>
							</div>
							<p className='text-xs font-bold text-white uppercase tracking-tight mb-1'>
								{order.paymentScreenshot ? 'Yape / Plin' : 'PayPal / Tarjeta'}
							</p>
							<p className='text-[11px] text-gray-500 uppercase truncate mb-4'>{order.customer.email}</p>

							<div className='bg-white/[0.03] rounded-xl p-3 border border-white/5'>
								<p className='text-[9px] text-gray-500 font-black uppercase mb-1 tracking-widest'>Subtotal</p>
								<p className='text-sm font-black text-white'>{formatPrice(order.totalAmount, currency, rates, baseCurrency)}</p>
							</div>
						</motion.div>

						{/* Shipping Info */}
						<motion.div
							initial={{ x: 20, opacity: 0 }}
							animate={{ x: 0, opacity: 1 }}
							transition={{ delay: 0.3 }}
							className='bg-white/[0.02] border border-white/5 rounded-3xl p-6'
						>
							<div className='flex items-center gap-3 mb-4 text-gray-500'>
								<LuMapPin size={18} />
								<span className='text-[10px] font-black uppercase tracking-widest'>Ubicación</span>
							</div>
							<div className='space-y-4'>
								<div>
									<p className='text-xs font-bold text-white uppercase tracking-tight'>{order.address.city}, {order.address.country}</p>
									<p className='text-[11px] text-gray-500 mt-0.5 uppercase'>{order.address.state}</p>
								</div>
								<div className='pt-4 border-t border-white/5'>
									<p className='text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-relaxed'>
										{order.address.city} • {order.address.postalCode}
									</p>
								</div>
							</div>
						</motion.div>
					</div>
				</div>
			</main>
		</div>
	);
};