import { useCartStore, CartState, ICartItem } from '../../store/cart.store';
import { useGlobalStore } from '../../store/global.store';
import { formatPrice } from '../../helpers';
import { useCurrencyStore } from '../../store/currency.store';
import { Link } from 'react-router-dom';
import { RiSecurePaymentLine } from 'react-icons/ri';
import { CartItem } from './CartItem';
import { AnimatePresence } from 'framer-motion';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { LuX } from 'react-icons/lu';

export const Cart = () => {
	const closeSheet = useGlobalStore((state) => state.closeSheet);
	const items = useCartStore((state: CartState) => state.items);
	const totalAmount = useCartStore((state: CartState) => state.totalAmount);
	const totalItemsInCart = useCartStore((state: CartState) => state.totalItemsInCart);
	const cleanCart = useCartStore((state: CartState) => state.cleanCart);
	const { currency, rates, baseCurrency } = useCurrencyStore();

	return (
		<div className='flex flex-col h-full bg-[#050505] text-white font-montserrat relative'>
			{/* Subtle ambient glow */}
			<div className='absolute top-[-10%] right-[-10%] w-[50%] h-[40%] bg-gaming-primary/5 blur-[120px] rounded-full pointer-events-none' />
			<div className='absolute bottom-[-10%] left-[-10%] w-[50%] h-[40%] bg-gaming-primary/5 blur-[120px] rounded-full pointer-events-none' />

			{/* HEADER */}
			<div className='p-6 border-b border-white/5 relative bg-black/40 backdrop-blur-xl z-20'>
				<div className='flex justify-between items-center mb-1'>
					<h2 className='text-2xl font-black tracking-tight uppercase'>Mi Carrito</h2>
					<button
						onClick={closeSheet}
						className='w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-all duration-300 group'
					>
						<LuX size={20} className='text-gray-400 group-hover:text-white transition-all' />
					</button>
				</div>
				<p className='text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold'>
					{totalItemsInCart} PRODUCTO{totalItemsInCart !== 1 ? 'S' : ''} SELECCIONADO{totalItemsInCart !== 1 ? 'S' : ''}
				</p>
			</div>

			<div className='flex-1 overflow-y-auto px-6 py-6 custom-scrollbar relative z-10'>
				{items.length === 0 ? (
					<div className='h-full flex flex-col items-center justify-center opacity-40 text-center'>
						<div className='w-20 h-20 mb-6 bg-white/[0.02] rounded-full border border-white/5 flex items-center justify-center'>
							<HiOutlineShoppingBag size={40} />
						</div>
						<p className='text-[10px] uppercase tracking-widest font-bold'>Tu inventario está vacío</p>
					</div>
				) : (
					<ul className='space-y-4'>
						<AnimatePresence mode='popLayout'>
							{items.map((item: ICartItem) => (
								<CartItem key={item.variantId} item={item} />
							))}
						</AnimatePresence>
					</ul>
				)}
			</div>

			{items.length > 0 && (
				<div className='p-6 border-t border-white/5 bg-black/40 backdrop-blur-xl space-y-4 relative z-20'>
					<div className='flex justify-between items-end mb-2'>
						<span className='text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]'>Subtotal</span>
						<span className='text-2xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
							{formatPrice(totalAmount, currency, rates, baseCurrency)}
						</span>
					</div>

					<div className='flex flex-col gap-3'>
						<Link
							to='/checkout'
							onClick={closeSheet}
							className='py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center rounded-xl hover:bg-gaming-primary transition-all shadow-xl gap-2'
						>
							<RiSecurePaymentLine size={16} />
							Pagar ahora
						</Link>
						<button
							onClick={cleanCart}
							className='py-3 text-gray-500 hover:text-red-400 text-[10px] font-bold uppercase tracking-widest transition-all'
						>
							Vaciar Carrito
						</button>
					</div>
				</div>
			)}
		</div>
	);
};
