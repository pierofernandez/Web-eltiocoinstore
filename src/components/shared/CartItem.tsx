import { LuMinus, LuPlus, LuX } from 'react-icons/lu';
import { useCartStore, ICartItem } from '../../store/cart.store';
import { formatPrice } from '../../helpers';
import { useCurrencyStore } from '../../store/currency.store';
import { motion } from 'framer-motion';

import { forwardRef } from 'react';

interface Props {
	item: ICartItem;
}

export const CartItem = forwardRef<HTMLLIElement, Props>(({ item }, ref) => {
	const removeItem = useCartStore((state) => state.removeItem);
	const updateQuantity = useCartStore((state) => state.updateQuantity);
	const { currency, rates, baseCurrency } = useCurrencyStore();

	const increaseQuantity = () => {
		updateQuantity(item.variantId, item.quantity + 1);
	};

	const decreaseQuantity = () => {
		if (item.quantity > 1) {
			updateQuantity(item.variantId, item.quantity - 1);
		}
	};

	return (
		<motion.li
			ref={ref}
			layout
			initial={{ opacity: 0, x: 20 }}
			animate={{ opacity: 1, x: 0 }}
			exit={{ opacity: 0, scale: 0.95 }}
			className='group relative bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl p-3 transition-all font-montserrat flex gap-4 items-center'
		>
			{/* IMAGE */}
			<div className='w-16 h-16 bg-zinc-900 rounded-xl overflow-hidden border border-white/5 flex-shrink-0'>
				<img
					src={item.image || '/img/placeholder-gaming.png'}
					alt={item.name}
					className='w-full h-full object-contain p-1 transition-transform group-hover:scale-110'
					onError={(e) => {
						(e.target as HTMLImageElement).src = '/img/placeholder-gaming.png';
					}}
				/>
			</div>

			{/* INFO */}
			<div className='flex-1 min-w-0'>
				<div className='flex justify-between items-start mb-1'>
					<h4 className='text-xs font-bold text-gray-100 truncate pr-2 uppercase tracking-tight'>
						{item.name}
					</h4>
					<button
						onClick={() => removeItem(item.variantId)}
						className='text-gray-600 hover:text-red-400 transition-colors'
						title='Eliminar'
					>
						<LuX size={14} />
					</button>
				</div>

				<p className='text-[9px] text-gray-500 uppercase tracking-widest mb-3 font-medium'>
					{item.color !== 'Default' ? item.color : 'ENTREGA DIGITAL'}
				</p>

				<div className='flex items-center justify-between'>
					<div className='flex items-center bg-white/[0.03] border border-white/5 rounded-lg overflow-hidden'>
						<button
							onClick={decreaseQuantity}
							disabled={item.quantity <= 1}
							className='w-7 h-7 flex items-center justify-center hover:bg-white/5 transition-colors text-xs disabled:opacity-20'
						>
							<LuMinus size={10} />
						</button>
						<span className='w-8 text-center text-[10px] font-black'>{item.quantity}</span>
						<button
							onClick={increaseQuantity}
							className='w-7 h-7 flex items-center justify-center hover:bg-white/5 transition-colors text-xs'
						>
							<LuPlus size={10} />
						</button>
					</div>

					<div className='text-right'>
						<p className='text-sm font-black text-white'>
							{formatPrice(item.price * item.quantity, currency, rates, baseCurrency)}
						</p>
					</div>
				</div>
			</div>
		</motion.li>
	);
});
