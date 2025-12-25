import { Link } from 'react-router-dom';
import { useOrders } from '../hooks';
import { TableOrders } from '../components/orders/TableOrders';
import { GiShoppingCart } from 'react-icons/gi';
import { OrderItemSingle } from '../components/interfaces';

export const OrdersUserPage = () => {
	const { data: orders, isLoading } = useOrders();

	if (isLoading) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[400px] gap-4 font-montserrat">
				<div className="w-10 h-10 border-4 border-gaming-primary/20 border-t-gaming-primary rounded-full animate-spin" />
				<p className="text-gray-500 text-sm animate-pulse uppercase tracking-widest font-black">Cargando tus pedidos...</p>
			</div>
		);
	}

	return (
		<div className='min-h-[500px] font-montserrat flex flex-col items-center py-10 relative overflow-hidden'>
			{/* Ambient background glow */}
			<div className='absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gaming-primary/5 rounded-full blur-[100px] pointer-events-none' />

			<div className='relative w-full max-w-5xl px-4 flex flex-col gap-6 md:gap-10 items-center'>
				<header className='flex flex-col items-center gap-2'>
					<div className='flex items-center gap-3'>
						<h1 className='text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white'>
							Mis <span className='text-gaming-primary'>Pedidos</span>
						</h1>
						<div className='bg-white/[0.05] border border-white/10 px-3 py-1 rounded-full backdrop-blur-md'>
							<span className='text-[9px] sm:text-[10px] font-black text-gaming-primary uppercase tracking-widest'>
								Total: {orders?.length || 0}
							</span>
						</div>
					</div>
					<p className='text-gray-500 text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-bold text-center'>Historial de transacciones</p>
				</header>

				{(!orders || orders.length === 0) ? (
					<div className="flex flex-col items-center gap-8 py-20 px-10 bg-white/[0.02] border border-white/5 rounded-[40px] w-full max-w-lg shadow-2xl backdrop-blur-xl relative overflow-hidden group">
						<div className='absolute -top-10 -right-10 w-40 h-40 bg-gaming-primary/5 rounded-full blur-3xl group-hover:bg-gaming-primary/10 transition-colors duration-500' />

						<div className="w-24 h-24 bg-gaming-primary/5 rounded-full flex items-center justify-center border border-gaming-primary/10 relative">
							<div className='absolute inset-0 bg-gaming-primary/10 rounded-full animate-pulse' />
							<GiShoppingCart size={40} className="text-gaming-primary relative z-10" />
						</div>

						<div className="text-center space-y-3 relative z-10">
							<h3 className="text-2xl font-black text-white uppercase tracking-tight">Sin pedidos aún</h3>
							<p className='text-gray-500 text-sm leading-relaxed max-w-[300px] font-medium'>
								Tus futuras batallas y conquistas aparecerán aquí. ¡Es hora de empezar tu colección!
							</p>
						</div>

						<Link
							to='/monedas'
							className='w-full max-w-[240px] bg-white text-black text-center uppercase font-black tracking-widest text-[11px] py-4 rounded-2xl hover:bg-gaming-primary transition-all duration-300 shadow-xl active:scale-95'
						>
							Explorar Tienda
						</Link>
					</div>
				) : (
					<div className='w-full'>
						<TableOrders orders={orders as OrderItemSingle[]} />
					</div>
				)}
			</div>
		</div>
	);
};