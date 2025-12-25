import { useState } from 'react';
import { formatPrice } from '../../helpers';
import { useCartStore } from '../../store/cart.store';
import { useDiscountStore } from '../../store/discount.store';
import { motion, AnimatePresence } from 'framer-motion';
import { useCurrencyStore } from '../../store/currency.store';
import { HiOutlineBadgeCheck, HiOutlineTag } from 'react-icons/hi';
import { RiShieldCheckLine } from 'react-icons/ri';

export const ItemsCheckout = () => {
	const cartItems = useCartStore(state => state.items);
	const totalAmount = useCartStore(state => state.totalAmount);
	const { currency, rates, baseCurrency } = useCurrencyStore();

	const [discountCode, setDiscountCode] = useState('');
	const [error, setError] = useState('');
	const { discount, setDiscount } = useDiscountStore();

	// Validación de código de descuento
	const handleApplyDiscount = () => {
		const code = discountCode.trim().toUpperCase();
		const validCodes = ['COR22', 'CHIO7', 'ZEKA10', 'JEICI8'];

		if (validCodes.includes(code)) {
			const discountAmount = totalAmount * 0.1;
			setDiscount(discountAmount);
			setError('');
		} else {
			setDiscount(0);
			setError('Código inválido o expirado');
		}
	};

	const finalTotal = totalAmount - discount;

	return (
		<div className="space-y-8 font-montserrat">
			{/* LISTA DE JUEGOS */}
			<div className="space-y-3">
				<AnimatePresence>
					{cartItems.map((item, index) => (
						<motion.div
							key={item.variantId}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.05 }}
							className="flex gap-4 p-3 bg-white/[0.02] border border-white/5 rounded-2xl group hover:bg-white/[0.04] transition-all"
						>
							<div className="w-14 h-14 bg-zinc-900 rounded-xl overflow-hidden border border-white/5 flex-shrink-0 relative">
								<img
									src={item.image || '/img/placeholder-gaming.png'}
									alt={item.name}
									className="w-full h-full object-contain p-1 transition-transform group-hover:scale-110"
									onError={(e) => {
										(e.target as HTMLImageElement).src = '/img/placeholder-gaming.png';
									}}
								/>
								<div className="absolute -top-1 -right-1 w-5 h-5 bg-white text-black text-[9px] font-black rounded-full flex items-center justify-center border border-black">
									{item.quantity}
								</div>
							</div>

							<div className="flex-1 flex flex-col justify-center min-w-0">
								<h4 className="text-xs font-bold text-gray-100 truncate line-clamp-1 uppercase">{item.name}</h4>
								<p className="text-[9px] text-gray-500 uppercase tracking-widest mt-0.5 font-medium">
									{item.color !== 'Default' ? item.color : 'Versión Digital'}
								</p>
							</div>

							<div className="flex flex-col items-end justify-center">
								<span className="text-sm font-black text-white">
									{formatPrice(item.price * item.quantity, currency, rates, baseCurrency)}
								</span>
							</div>
						</motion.div>
					))}
				</AnimatePresence>
			</div>

			{/* CÓDIGO DE DESCUENTO - Minimalista */}
			<div className="pt-2">
				<div className="flex gap-2">
					<HiOutlineTag className="text-gray-500 mt-3" size={18} />
					<input
						type="text"
						value={discountCode}
						onChange={(e) => setDiscountCode(e.target.value)}
						placeholder="Código promocional"
						className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 text-sm focus:border-gaming-primary/40 outline-none transition-all placeholder:text-gray-600"
					/>
					<button
						onClick={handleApplyDiscount}
						className="px-6 bg-white/[0.05] hover:bg-white text-white hover:text-black rounded-xl text-xs font-bold uppercase tracking-widest transition-all border border-white/5"
					>
						Aplicar
					</button>
				</div>
				{error && <p className="text-red-500 text-[10px] mt-2 ml-1 uppercase font-bold tracking-wider">{error}</p>}
				{discount > 0 && (
					<div className="flex items-center gap-2 mt-2 ml-1 text-gaming-primary">
						<HiOutlineBadgeCheck />
						<p className="text-[10px] uppercase font-bold tracking-wider">¡Descuento Activado!</p>
					</div>
				)}
			</div>

			{/* TOTALES FINALES */}
			<div className="space-y-4 pt-4 border-t border-white/5">
				<div className="space-y-3">
					<div className="flex justify-between text-sm">
						<span className="text-gray-500">Subtotal</span>
						<span className="text-white font-medium">
							{formatPrice(totalAmount, currency, rates, baseCurrency)}
						</span>
					</div>

					{discount > 0 && (
						<div className="flex justify-between text-sm">
							<span className="text-gray-500">Descuento Especial</span>
							<span className="text-gaming-primary font-bold">
								-{formatPrice(discount, currency, rates, baseCurrency)}
							</span>
						</div>
					)}

					<div className="flex justify-between text-sm">
						<span className="text-gray-500">Gestión y Envío</span>
						<span className="text-gaming-primary font-bold uppercase tracking-wider text-xs">Gratis</span>
					</div>
				</div>

				<div className="flex justify-between items-end pt-2 border-t border-white/10">
					<span className="text-base font-bold tracking-tight uppercase">Total Final</span>
					<span className="text-2xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
						{formatPrice(finalTotal, currency, rates, baseCurrency)}
					</span>
				</div>
			</div>

			{/* SELLOS DE CONFIANZA */}
			<div className="grid grid-cols-2 gap-3 pt-4">
				<div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3">
					<div className="w-8 h-8 rounded-full bg-gaming-primary/10 flex items-center justify-center text-gaming-primary">
						<HiOutlineBadgeCheck size={18} />
					</div>
					<div className="flex flex-col">
						<span className="text-[10px] font-bold uppercase tracking-tighter">Garantía</span>
						<span className="text-[9px] text-gray-500 uppercase">Verificada</span>
					</div>
				</div>
				<div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-3">
					<div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
						<RiShieldCheckLine size={18} />
					</div>
					<div className="flex flex-col">
						<span className="text-[10px] font-bold uppercase tracking-tighter">Soporte</span>
						<span className="text-[9px] text-gray-500 uppercase">24/7 Activo</span>
					</div>
				</div>
			</div>
		</div>
	);
};
