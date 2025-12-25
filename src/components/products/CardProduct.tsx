import { FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../helpers';
import { Tag } from '../shared/Tag';
import { useCartStore } from '../../store/cart.store';
import { useCurrencyStore } from '../../store/currency.store';
import toast from 'react-hot-toast';
import { VariantProduct } from '../interfaces';

interface Props {
	img: string;
	name: string;
	price: number;
	slug: string;
	colors: { name: string; color: string }[];
	variants: VariantProduct[];
}

export const CardProduct = ({
	img,
	name,
	price,
	slug,
	colors,
	variants,
}: Props) => {
	const addItem = useCartStore(state => state.addItem);
	const { currency, rates, baseCurrency } = useCurrencyStore();

	const handleAddClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();

		// Usar la primera variante disponible
		const firstVariant = variants && variants.length > 0 ? variants[0] : null;

		if (firstVariant && firstVariant.stock > 0) {
			addItem({
				variantId: firstVariant.id,
				productId: slug,
				name,
				image: img,
				color: colors[0]?.name || 'Default',
				price: firstVariant.price,
				quantity: 1,
			});
			toast.success('Producto añadido al carrito', {
				position: 'bottom-right',
			});
		} else {
			const message = !firstVariant ? 'Producto no disponible' : 'Producto agotado';
			toast.error(message, {
				position: 'bottom-right',
			});
		}
	};

	const stock = variants[0]?.stock || 0;



	return (
		<div className='group relative bg-transparent transition-all duration-300 hover:-translate-y-1'>

			{/* Product Image Container */}
			<Link
				to={`/monedas/${slug}`}
				className='block relative w-full aspect-[3/4] overflow-hidden rounded-sm bg-gaming-card/20'
			>
				{/* Stock Badge */}
				<div className='absolute top-2 left-2 z-20'>
					{stock === 0 && <Tag contentTag='agotado' />}
				</div>

				<img
					src={img}
					alt={name}
					className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
				/>

				{/* Add to Cart Button - Slide Up on Hover */}
				<div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6'>
					<button
						className='bg-gaming-primary text-gaming-dark px-8 py-3 rounded-sm font-black font-orbitron uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-yellow-400 hover:shadow-[0_0_15px_#FFD700]'
						onClick={handleAddClick}
					>
						<div className='flex items-center gap-2'>
							<FiPlus className='w-4 h-4' />
							<span>Comprar</span>
						</div>
					</button>
				</div>
			</Link>

			{/* Product Info */}
			<div className='pt-4 px-1'>
				{/* Product Name */}
				<h3 className='text-lg font-bold text-white mb-1 leading-tight group-hover:text-gaming-primary transition-colors font-rajdhani truncate'>
					{name}
				</h3>

				{/* Price */}
				<div className='flex items-center justify-between'>
					<span className='text-xl font-black text-gaming-primary font-orbitron'>
						{formatPrice(price, currency, rates, baseCurrency)}
					</span>

					{/* Stock indicator */}
					{stock > 0 && (
						<div className='text-[10px] uppercase font-bold text-gray-500 flex items-center gap-1'>
							<div className='w-1 h-1 bg-green-500 rounded-full'></div>
							Stock
						</div>
					)}
				</div>
			</div>
		</div>
	);
};